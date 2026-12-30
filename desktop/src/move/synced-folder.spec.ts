import { syncedFolder } from "./synced-folder";

describe("syncedFolder", () => {
  const mac = { platform: "darwin", homeDir: "/Users/a" } as const;
  const windows = { platform: "win32", homeDir: "C:\\Users\\a" } as const;

  it.each([
    [
      "/Users/a/Library/Mobile Documents/com~apple~CloudDocs/Troskovnik",
      "iCloud Drive",
    ],
    [
      "/Users/a/Library/CloudStorage/GoogleDrive-a@example.com/My Drive/M",
      "GoogleDrive",
    ],
    ["/Users/a/Library/CloudStorage/OneDrive-Personal/Troskovnik", "OneDrive"],
    ["/Users/a/Dropbox/Troskovnik", "Dropbox"],
    ["/Users/a/Documents/Dropbox/Troskovnik", "Dropbox"],
    ["/Volumes/Big/kDrive/Troskovnik", "kDrive"],
  ])("knows %s on a Mac", (folder, service) => {
    expect(syncedFolder(folder, mac)).toEqual({ service, certain: true });
  });

  it.each(["/Users/a/Documents/Troskovnik", "/users/A/desktop/Troskovnik"])(
    "says %s only may be synced: iCloud Drive can be told to",
    (folder) => {
      expect(syncedFolder(folder, mac)).toEqual({
        service: "iCloud Drive",
        certain: false,
      });
    },
  );

  it.each([
    "/Users/a/Library/Application Support/Troskovnik",
    "/Users/a/Library/CloudStorage",
    "/Users/b/Documents/Troskovnik",
    "/Users/a/Troskovnik",
    "/Volumes/Big/Dropbox-old/Troskovnik",
  ])("leaves %s alone", (folder) => {
    expect(syncedFolder(folder, mac)).toBeNull();
  });

  it.each([
    ["C:\\Users\\a\\OneDrive\\Documents\\Troskovnik", "OneDrive"],
    ["C:\\Users\\a\\OneDrive - Contoso\\Troskovnik", "OneDrive"],
    ["D:\\Dropbox (Personal)\\Troskovnik", "Dropbox"],
    ["G:\\My Drive\\Troskovnik", "My Drive"],
    ["C:\\Users\\a\\iCloudDrive\\Troskovnik", "iCloudDrive"],
  ])("knows %s on Windows", (folder, service) => {
    expect(syncedFolder(folder, windows)).toEqual({ service, certain: true });
  });

  it.each([
    "C:\\Users\\a\\AppData\\Local\\Troskovnik",
    "C:\\Users\\a\\Documents\\Troskovnik",
    "D:\\Troskovnik",
  ])("leaves %s alone on Windows", (folder) => {
    expect(syncedFolder(folder, windows)).toBeNull();
  });
});
