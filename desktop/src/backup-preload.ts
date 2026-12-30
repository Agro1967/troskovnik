import { contextBridge, ipcRenderer } from "electron";

/**
 * The Backups page's preload. The page gets `window.troskovnikBackup`; it never
 * sees `ipcRenderer`, and only `save` carries a value, which the main process
 * checks. A folder is never named by the page: the main process opens the
 * system's own dialog. Sandboxed, so the channel names are a copy of
 * `shell/backup-channels.ts`, held equal by `backup-preload.spec.ts`.
 */

export const BACKUP_API_NAME = "troskovnikBackup";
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

export interface BackupApi {
  view(): Promise<unknown>;
  /** Resolves to a sentence when the folder cannot be used, else null. */
  chooseFolder(): Promise<unknown>;
  removeFolder(): Promise<unknown>;
  /** Resolves to the sentence to show. */
  save(choice: unknown): Promise<unknown>;
  backUpNow(): Promise<unknown>;
  openFolder(): Promise<unknown>;
  later(): Promise<unknown>;
  never(): Promise<unknown>;
  subscribe(listener: () => void): void;
}

export const backupApi: BackupApi = {
  view: () => ipcRenderer.invoke(BACKUP_CHANNELS.view),
  chooseFolder: () => ipcRenderer.invoke(BACKUP_CHANNELS.chooseFolder),
  removeFolder: () => ipcRenderer.invoke(BACKUP_CHANNELS.removeFolder),
  save: (choice) => ipcRenderer.invoke(BACKUP_CHANNELS.save, choice),
  backUpNow: () => ipcRenderer.invoke(BACKUP_CHANNELS.backUpNow),
  openFolder: () => ipcRenderer.invoke(BACKUP_CHANNELS.openFolder),
  later: () => ipcRenderer.invoke(BACKUP_CHANNELS.later),
  never: () => ipcRenderer.invoke(BACKUP_CHANNELS.never),
  subscribe(listener) {
    ipcRenderer.on(BACKUP_CHANNELS.changed, () => listener());
  },
};

contextBridge.exposeInMainWorld(BACKUP_API_NAME, backupApi);
