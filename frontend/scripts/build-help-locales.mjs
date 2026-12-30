#!/usr/bin/env node
// Build the bundled Serbian help from the reviewed Latin Markdown.
// Keep the original section IDs so links from the app and older guides work.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { githubSlug, renderPage } from './website-docs/markdown.mjs';

const docs = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'website', 'docs');
const latin = join(docs, 'sr-Latn');
const cyrillic = join(docs, 'sr-Cyrl');
const nav = JSON.parse(readFileSync(join(docs, 'nav.json'), 'utf8'));
const originalIndex = JSON.parse(readFileSync(join(docs, 'search-index.json'), 'utf8'));
const slugs = ['index', ...nav.flatMap((group) => group.pages.map((page) => page.slug))];
const validSlugs = new Set(slugs);
const expectedFiles = new Set(slugs.map((slug) => `${slug}.md`));

const letters = {
  a: 'а', b: 'б', c: 'ц', č: 'ч', ć: 'ћ', d: 'д', đ: 'ђ', e: 'е',
  f: 'ф', g: 'г', h: 'х', i: 'и', j: 'ј', k: 'к', l: 'л', m: 'м',
  n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', š: 'ш', t: 'т', u: 'у',
  v: 'в', z: 'з', ž: 'ж',
};
const pairs = { nj: 'њ', lj: 'љ', dž: 'џ' };

function transcribe(text) {
  return text
    .replace(/DŽ|Dž|dž|LJ|Lj|lj|NJ|Nj|nj|[A-Za-zČĆĐŠŽčćđšž]/g, (token) => {
      const lower = token.toLowerCase();
      const mapped = pairs[lower] ?? letters[lower];
      if (!mapped) return token;
      return token[0] === token[0].toUpperCase() ? mapped.toUpperCase() : mapped;
    });
}

// Only prose changes script. Code, link destinations and URLs keep their bytes.
function transcribeMarkdown(markdown) {
  let fenced = false;
  return markdown.split('\n').map((line) => {
    if (/^\s*```/.test(line)) {
      fenced = !fenced;
      return line;
    }
    if (fenced) return line;
    return line
      .split(/(`+[^`]*`+|\]\([^)]*\)|<[^>]*>|https?:\/\/\S+)/g)
      .map((part) =>
        /^(?:`|\]\(|<|https?:\/\/)/.test(part) ? part : transcribe(part),
      )
      .join('');
  }).join('\n');
}

function pageUrl(slug) {
  return `/docs/${slug === 'index' ? '' : slug}`;
}

function stableId(id) {
  return id;
}

function headings(markdown) {
  const seen = new Map();
  let fenced = false;
  return markdown.split('\n').flatMap((line) => {
    if (/^\s*```/.test(line)) fenced = !fenced;
    if (fenced) return [];
    const match = line.match(/^(#{1,4}) (.+)$/);
    if (!match) return [];
    const base = githubSlug(match[2]);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return [{ depth: match[1].length, id: stableId(count ? `${base}-${count}` : base) }];
  });
}

function withDeepAnchors(slug, markdown) {
  const source = headings(readFileSync(join(docs, `${slug}.md`), 'utf8'));
  const translated = headings(markdown);
  if (source.length !== translated.length ||
      source.some((heading, i) => heading.depth !== translated[i].depth)) {
    throw new Error(`${slug}: translated heading structure differs from English`);
  }
  let index = 0;
  let fenced = false;
  const lines = [];
  for (const line of markdown.split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const heading = fenced ? null : line.match(/^(#{1,4}) (.+)$/);
    if (heading) {
      const original = source[index];
      const current = translated[index];
      if (original.depth === 4 && original.id !== current.id) {
        const anchor = `<a id="${original.id}"></a>`;
        if (lines.slice(-2).find((previous) => previous === anchor) === undefined) {
          lines.push(anchor, '');
        }
      }
      index += 1;
    }
    lines.push(line);
  }
  return lines.join('\n');
}

function render(slug, markdown) {
  const page = renderPage({ slug, markdown, docsDir: docs, slugs: validSlugs });
  if (page.errors.length) {
    // English anchors remain valid in the in-app guide; translated heading
    // slugs are therefore not used to validate link hashes here.
    const otherErrors = page.errors.filter((error) => !error.includes('heading'));
    if (otherErrors.length) throw new Error(`${slug}: ${otherErrors.join('; ')}`);
  }
  return page;
}

function indexFor(pages) {
  return slugs.flatMap((slug) => {
    const source = originalIndex.filter((entry) => entry.u.split('#')[0] === pageUrl(slug));
    const target = pages.get(slug);
    if (source.length !== target.sections.length) {
      throw new Error(`${slug}: ${source.length} source sections, ${target.sections.length} translated`);
    }
    return source.map((entry, i) => ({
      u: stableId(entry.u),
      p: target.title,
      h: target.sections[i].heading,
      x: target.sections[i].text,
    }));
  });
}

function navFor(pages, language) {
  const groupNames = [
    'Početak', 'Osnovne funkcije', 'Organizacija i izveštaji', 'AI', 'Administracija',
  ];
  return nav.map((group, i) => ({
    group: language === 'sr-Cyrl' ? transcribe(groupNames[i] ?? group.group) : (groupNames[i] ?? group.group),
    pages: group.pages.map((page) => {
      const section = pages.get(page.slug).sections[0];
      return {
        slug: page.slug,
        summary: (section?.text ?? page.summary).slice(0, 220),
      };
    }),
  }));
}

function writeJson(file, value) {
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function main() {
  const actual = readdirSync(latin).filter((name) => name.endsWith('.md'));
  const missing = [...expectedFiles].filter((name) => !actual.includes(name));
  if (missing.length) throw new Error(`Missing Serbian help: ${missing.join(', ')}`);
  const extra = actual.filter((name) => !expectedFiles.has(name));
  if (extra.length) throw new Error(`Unexpected Serbian help: ${extra.join(', ')}`);
  mkdirSync(cyrillic, { recursive: true });
  const latinPages = new Map();
  const cyrillicPages = new Map();
  for (const slug of slugs) {
    const source = withDeepAnchors(
      slug,
      readFileSync(join(latin, `${slug}.md`), 'utf8'),
    );
    writeFileSync(join(latin, `${slug}.md`), source);
    const cyrl = transcribeMarkdown(source);
    writeFileSync(join(cyrillic, `${slug}.md`), cyrl);
    latinPages.set(slug, render(slug, source));
    cyrillicPages.set(slug, render(slug, cyrl));
  }
  for (const [directory, pages, language] of [
    [latin, latinPages, 'sr-Latn'],
    [cyrillic, cyrillicPages, 'sr-Cyrl'],
  ]) {
    writeJson(join(directory, 'nav.json'), navFor(pages, language));
    writeJson(join(directory, 'search-index.json'), indexFor(pages));
  }
  process.stdout.write(`Built ${slugs.length} help pages in each Serbian script.\n`);
}

main();
