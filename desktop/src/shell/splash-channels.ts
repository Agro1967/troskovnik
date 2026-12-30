/**
 * The splash window's IPC, all of it: the main process pushes the view, the
 * page sends Retry, Repair or Quit. `splash-preload.ts` carries its own copy of these
 * names (a sandboxed preload cannot load this module); `splash-preload.spec.ts`
 * holds the copies equal.
 */
export const SPLASH_CHANNELS = {
  view: "troskovnik-splash:view",
  retry: "troskovnik-splash:retry",
  repair: "troskovnik-splash:repair",
  quit: "troskovnik-splash:quit",
} as const;
