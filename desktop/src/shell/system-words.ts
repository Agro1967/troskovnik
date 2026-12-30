/**
 * What the shell calls the computer it runs on. Windows' words are also used
 * for a development run on Linux, which nobody but a developer sees.
 */
export interface SystemWords {
  readonly system: string;
  readonly account: string;
  readonly computer: string;
  /** Where the Troškovnik icon is, and the menu behind it. */
  readonly trayIcon: string;
  readonly trayMenu: string;
}

const WINDOWS: SystemWords = {
  system: "Windows",
  account: "Windows nalog",
  computer: "ovaj računar",
  trayIcon: "ikonica Troškovnika u sistemskoj traci",
  trayMenu: "meni sistemske trake",
};

const MAC: SystemWords = {
  system: "macOS",
  account: "korisnički nalog na Macu",
  computer: "ovaj Mac",
  trayIcon: "ikonica Troškovnika u traci menija",
  trayMenu: "meni iza ikonice Troškovnika u traci menija",
};

export function systemWords(platform: NodeJS.Platform): SystemWords {
  return platform === "darwin" ? MAC : WINDOWS;
}
