/**
 * The Backups window's IPC, all of it. `backup-preload.ts` carries its own
 * copy of these names (a sandboxed preload cannot load this module);
 * `backup-preload.spec.ts` holds the copies equal.
 */
export const BACKUP_CHANNELS = {
  view: "troskovnik-backup:view",
  chooseFolder: "troskovnik-backup:choose-folder",
  removeFolder: "troskovnik-backup:remove-folder",
  save: "troskovnik-backup:save",
  backUpNow: "troskovnik-backup:back-up-now",
  openFolder: "troskovnik-backup:open-folder",
  later: "troskovnik-backup:later",
  never: "troskovnik-backup:never",
  changed: "troskovnik-backup:changed",
} as const;
