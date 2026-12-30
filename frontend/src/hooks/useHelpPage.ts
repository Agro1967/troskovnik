'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { helpApi, helpLocale, type HelpLocale, type HelpPage } from '@/lib/help';

type Settled = { slug: string; lang?: HelpLocale; attempt: number; page: HelpPage | null };

interface HelpPageState {
  /** The page for the requested slug; `null` while loading and after a failure. */
  page: HelpPage | null;
  /** The request for the requested slug failed. Never an empty page: the caller shows why. */
  error: boolean;
  loading: boolean;
  retry: () => void;
}

/**
 * One page of the bundled guide.
 *
 * The result is kept with the slug, language and attempt that produced it.
 * A failed request is shown as an error state. `helpApi.getPage` shares
 * in-flight requests and caches successes.
 */
export function useHelpPage(slug: string | null): HelpPageState {
  const lang = helpLocale(useLocale());
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<Settled | null>(null);

  useEffect(() => {
    if (slug === null) return;
    let cancelled = false;
    helpApi.getPage(slug, lang).then(
      (page) => {
        if (!cancelled) setSettled({ slug, lang, attempt, page });
      },
      () => {
        if (!cancelled) setSettled({ slug, lang, attempt, page: null });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [slug, lang, attempt]);

  const current =
    settled && settled.slug === slug && settled.lang === lang && settled.attempt === attempt
      ? settled
      : null;

  return {
    page: current?.page ?? null,
    error: current !== null && current.page === null,
    loading: slug !== null && current === null,
    retry: () => setAttempt((a) => a + 1),
  };
}
