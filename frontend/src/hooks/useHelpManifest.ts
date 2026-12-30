'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { helpApi, helpLocale, type HelpLocale, type HelpManifest } from '@/lib/help';

/**
 * The bundled guide's manifest (`GET /help`): its version and whether a guide
 * is bundled at all. `null` while unread or on failure -- a consumer that
 * needs the version (the panel's footer) simply shows nothing until it
 * arrives, same as a failed read. `helpApi.getManifest` dedupes and caches
 * requests for the same language.
 */
export function useHelpManifest(): HelpManifest | null {
  const lang = helpLocale(useLocale());
  const [settled, setSettled] = useState<{ lang?: HelpLocale; manifest: HelpManifest } | null>(null);

  useEffect(() => {
    let cancelled = false;
    helpApi.getManifest(lang).then(
      (manifest) => {
        if (!cancelled) setSettled({ lang, manifest });
      },
      () => {
        // Unknown stays unknown; the footer just omits the version.
      },
    );
    return () => {
      cancelled = true;
    };
  }, [lang]);

  return settled && settled.lang === lang ? settled.manifest : null;
}
