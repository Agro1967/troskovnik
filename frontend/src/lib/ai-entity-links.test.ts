import { describe, it, expect } from 'vitest';
import {
  isTroskovnikHref,
  resolveEntityHref,
  stripLinkMarkup,
} from './ai-entity-links';

const uuid = '123e4567-e89b-42d3-a456-426614174000';

describe('stripLinkMarkup', () => {
  it('collapses a markdown link to its label text', () => {
    expect(
      stripLinkMarkup(`Spending on [Dining](troskovnik://category/${uuid}) is up.`),
    ).toBe('Spending on Dining is up.');
  });

  it('collapses multiple links in one string', () => {
    expect(
      stripLinkMarkup(
        `[Netflix](troskovnik://payee/${uuid}) in [Streaming](troskovnik://category/${uuid})`,
      ),
    ).toBe('Netflix in Streaming');
  });

  it('leaves plain text without links unchanged', () => {
    expect(stripLinkMarkup('No links here')).toBe('No links here');
  });
});

describe('resolveEntityHref', () => {
  it('maps an account link to the transactions page with accountStatus=all', () => {
    expect(resolveEntityHref(`troskovnik://account/${uuid}`)).toBe(
      `/transactions?accountId=${uuid}&accountStatus=all`,
    );
  });

  it('maps a payee link to a payee filter', () => {
    expect(resolveEntityHref(`troskovnik://payee/${uuid}`)).toBe(
      `/transactions?payeeId=${uuid}`,
    );
  });

  it('maps a category link to a category filter', () => {
    expect(resolveEntityHref(`troskovnik://category/${uuid}`)).toBe(
      `/transactions?categoryId=${uuid}`,
    );
  });

  it('maps a transaction link to the highlight deep link', () => {
    expect(resolveEntityHref(`troskovnik://transaction/${uuid}`)).toBe(
      `/transactions?targetTransactionId=${uuid}`,
    );
  });

  it('maps a security link to the securities page highlight', () => {
    expect(resolveEntityHref(`troskovnik://security/${uuid}`)).toBe(
      `/securities?highlight=${uuid}`,
    );
  });

  it('maps a scheduled link to the bills page highlight', () => {
    expect(resolveEntityHref(`troskovnik://scheduled/${uuid}`)).toBe(
      `/bills?highlight=${uuid}`,
    );
  });

  it('accepts an uppercase UUID and scheme', () => {
    expect(
      resolveEntityHref(`TROSKOVNIK://payee/${uuid.toUpperCase()}`),
    ).toBe(`/transactions?payeeId=${uuid.toUpperCase()}`);
  });

  it('rejects unknown entity types (including MCP resource URIs and out-of-scope entities)', () => {
    // budget/report were intentionally left out of Phase 2.
    expect(resolveEntityHref(`troskovnik://budget/${uuid}`)).toBeNull();
    expect(resolveEntityHref(`troskovnik://report/${uuid}`)).toBeNull();
    expect(resolveEntityHref('troskovnik://accounts')).toBeNull();
    expect(resolveEntityHref('troskovnik://financial-summary')).toBeNull();
  });

  it('rejects malformed ids', () => {
    expect(resolveEntityHref('troskovnik://payee/not-a-uuid')).toBeNull();
    expect(resolveEntityHref(`troskovnik://payee/${uuid.slice(0, -1)}`)).toBeNull();
    expect(resolveEntityHref(`troskovnik://payee/${uuid}0`)).toBeNull();
  });

  it('rejects trailing junk and query smuggling', () => {
    expect(resolveEntityHref(`troskovnik://payee/${uuid}?x=1`)).toBeNull();
    expect(resolveEntityHref(`troskovnik://payee/${uuid}/extra`)).toBeNull();
    expect(resolveEntityHref(`troskovnik://payee/${uuid}#frag`)).toBeNull();
  });

  it('rejects non-troskovnik and empty hrefs', () => {
    expect(resolveEntityHref('https://example.com')).toBeNull();
    expect(resolveEntityHref('/transactions?payeeId=x')).toBeNull();
    expect(resolveEntityHref('')).toBeNull();
    expect(resolveEntityHref(undefined)).toBeNull();
  });
});

describe('isTroskovnikHref', () => {
  it('detects the troskovnik scheme case-insensitively', () => {
    expect(isTroskovnikHref(`troskovnik://payee/${uuid}`)).toBe(true);
    expect(isTroskovnikHref('TrOsKoVnIk://anything')).toBe(true);
  });

  it('returns false for other schemes and missing hrefs', () => {
    expect(isTroskovnikHref('https://example.com')).toBe(false);
    expect(isTroskovnikHref('/transactions')).toBe(false);
    expect(isTroskovnikHref(undefined)).toBe(false);
  });
});
