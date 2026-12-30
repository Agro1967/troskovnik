/**
 * The "Set up another device" window's IPC, all of it. `lan-setup-preload.ts`
 * carries its own copy of these names (a sandboxed preload cannot load this
 * module); `lan-setup-preload.spec.ts` holds the copies equal.
 */
export const LAN_SETUP_CHANNELS = {
  view: "troskovnik-lan:view",
  saveRoot: "troskovnik-lan:save-root",
  replaceRoot: "troskovnik-lan:replace-root",
  changed: "troskovnik-lan:changed",
} as const;
