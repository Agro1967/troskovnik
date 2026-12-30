import { posix, win32 } from "path";

import {
  installDirOf,
  installsItsOwnUpdates,
  MAC_BUILDS_ARE_SIGNED,
  macDownloadUrl,
  runsFromTemporaryPlace,
} from "./mac-app";

const INSTALLED = "/Applications/Troskovnik.app/Contents/MacOS/Troškovnik";

describe("installsItsOwnUpdates", () => {
  it("does everywhere but on an unsigned Mac build", () => {
    expect(installsItsOwnUpdates("win32")).toBe(true);
    expect(installsItsOwnUpdates("linux")).toBe(true);
    expect(installsItsOwnUpdates("darwin")).toBe(MAC_BUILDS_ARE_SIGNED);
  });
});

describe("macDownloadUrl", () => {
  it("is the disk image of that version's release", () => {
    expect(macDownloadUrl("1.25.0-beta.7")).toBe(
      "https://github.com/Agro1967/troskovnik/releases/download/v1.25.0-beta.7/Troskovnik-1.25.0-beta.7-arm64.dmg",
    );
  });

  it("follows the release it was found in when that has a longer tag", () => {
    expect(macDownloadUrl("1.25.0-beta.7", "v1.25.0-beta.7.2")).toBe(
      "https://github.com/Agro1967/troskovnik/releases/download/v1.25.0-beta.7.2/Troskovnik-1.25.0-beta.7-arm64.dmg",
    );
  });

  it("cannot be led elsewhere by a version or a tag", () => {
    expect(new URL(macDownloadUrl("1", "../../x?y#z")).pathname).toMatch(
      /^\/Agro1967\/troskovnik\/releases\/download\/\.\.%2F/,
    );
    expect(new URL(macDownloadUrl("1/../../../x?y#z")).pathname).toMatch(
      /^\/Agro1967\/troskovnik\/releases\/download\/v1%2F/,
    );
  });
});

describe("installDirOf", () => {
  it("is the whole bundle on macOS", () => {
    expect(installDirOf(INSTALLED, posix.dirname, "darwin")).toBe(
      "/Applications/Troskovnik.app",
    );
  });

  it("is the executable's folder anywhere else", () => {
    expect(
      installDirOf("C:\\Programs\\Troškovnik\\Troskovnik.exe", win32.dirname, "win32"),
    ).toBe("C:\\Programs\\Troškovnik");
    expect(
      installDirOf("/x/electron/dist/electron", posix.dirname, "darwin"),
    ).toBe("/x/electron/dist");
  });
});

describe("runsFromTemporaryPlace", () => {
  it("knows the disk image and macOS's own temporary copy", () => {
    expect(
      runsFromTemporaryPlace(
        "/Volumes/Troškovnik 1.25.0/Troskovnik.app/Contents/MacOS/Troškovnik",
      ),
    ).toBe(true);
    expect(
      runsFromTemporaryPlace(
        "/private/var/folders/x/T/AppTranslocation/1-2/d/Troskovnik.app/Contents/MacOS/Troškovnik",
      ),
    ).toBe(true);
  });

  it("leaves an installed application alone", () => {
    expect(runsFromTemporaryPlace(INSTALLED)).toBe(false);
    expect(runsFromTemporaryPlace(`/Users/a${INSTALLED}`)).toBe(false);
  });
});
