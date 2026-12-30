import { contextBridge, ipcRenderer, IpcRendererEvent } from "electron";

/**
 * The splash page's preload: four channels and nothing else. The page gets
 * `window.troskovnikSplash` with `onView`, `retry`, `repair` and `quit`; it never sees
 * `ipcRenderer` itself. Sandboxed, so the channel names are a copy of
 * `shell/splash-channels.ts`, held equal by `splash-preload.spec.ts`.
 */

export const SPLASH_API_NAME = "troskovnikSplash";
export const SPLASH_CHANNELS = {
  view: "troskovnik-splash:view",
  retry: "troskovnik-splash:retry",
  repair: "troskovnik-splash:repair",
  quit: "troskovnik-splash:quit",
} as const;

export interface SplashApi {
  onView(listener: (view: unknown) => void): void;
  retry(): void;
  repair(): void;
  quit(): void;
}

export const splashApi: SplashApi = {
  onView(listener) {
    ipcRenderer.on(SPLASH_CHANNELS.view, (_event: IpcRendererEvent, view) =>
      listener(view),
    );
  },
  retry: () => ipcRenderer.send(SPLASH_CHANNELS.retry),
  repair: () => ipcRenderer.send(SPLASH_CHANNELS.repair),
  quit: () => ipcRenderer.send(SPLASH_CHANNELS.quit),
};

contextBridge.exposeInMainWorld(SPLASH_API_NAME, splashApi);
