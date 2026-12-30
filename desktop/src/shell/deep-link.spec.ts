import {
  findDeepLinkArgument,
  MAX_DEEP_LINK_LENGTH,
  parseDeepLink,
} from "./deep-link";

const ORIGIN = "http://127.0.0.1:3380";

describe("parseDeepLink", () => {
  it.each([
    ["troskovnik://open/accounts", `${ORIGIN}/accounts`],
    ["troskovnik://open/accounts/", `${ORIGIN}/accounts/`],
    ["troskovnik://open", `${ORIGIN}/`],
    ["troskovnik://open/", `${ORIGIN}/`],
    ["troskovnik://open?tab=1", `${ORIGIN}/?tab=1`],
    [
      "troskovnik://open/reports/net-worth?range=ytd#top",
      `${ORIGIN}/reports/net-worth?range=ytd#top`,
    ],
    ["TROSKOVNIK://OPEN/accounts", `${ORIGIN}/accounts`],
    ["troskovnik://open/a%20b", `${ORIGIN}/a%20b`],
  ])("maps %s onto the app origin", (raw, expected) => {
    expect(parseDeepLink(raw, ORIGIN)).toBe(expected);
  });

  it.each([
    // Not the route.
    ["another host", "troskovnik://settings/accounts"],
    ["an empty host", "troskovnik:///accounts"],
    ["no slashes", "troskovnik:open/accounts"],
    ["a host that only starts with open", "troskovnik://opener/accounts"],
    ["a host carrying open as a subdomain", "troskovnik://open.evil.example/x"],
    ["a port", "troskovnik://open:3380/accounts"],
    ["credentials", "troskovnik://user:pw@open/accounts"],
    ["a user only", "troskovnik://user@open/accounts"],
    ["open as the user", "troskovnik://open@evil.example/accounts"],
    ["another scheme", "https://open/accounts"],
    ["a lookalike scheme", "troskovnikx://open/accounts"],
    ["the scheme without the separator", "troskovnik:"],
    // Leaving the origin.
    ["a protocol-relative path", "troskovnik://open//evil.example/x"],
    [
      "a protocol-relative path after the query mark",
      "troskovnik://open//evil.example?x",
    ],
    ["a backslash", "troskovnik://open/\\evil.example"],
    ["a backslash pair", "troskovnik://open\\\\evil.example"],
    ["an encoded slash", "troskovnik://open/%2fevil.example"],
    ["an encoded slash, upper case", "troskovnik://open/%2Fevil.example"],
    ["an encoded backslash", "troskovnik://open/%5cevil.example"],
    ["an encoded dot segment", "troskovnik://open/%2e%2e/x"],
    ["a double-encoded slash", "troskovnik://open/%252fevil.example"],
    ["a dot-dot segment", "troskovnik://open/../../etc/passwd"],
    ["a dot segment", "troskovnik://open/./accounts"],
    ["a tab the parser would drop", "troskovnik://open/\t/evil.example"],
    ["a newline", "troskovnik://open/accounts\n"],
    ["a space", "troskovnik://open/ accounts"],
    ["a leading space", " troskovnik://open/accounts"],
    ["a NUL", "troskovnik://open/accounts\u0000"],
    ["a non-ASCII character", "troskovnik://open/accounts\u2215evil"],
    ["a javascript: URL", "javascript:alert(1)"],
    ["a file: URL", "file:///C:/Windows/System32/calc.exe"],
    // Not input at all.
    ["an empty string", ""],
    ["an over-long link", `troskovnik://open/${"a".repeat(MAX_DEEP_LINK_LENGTH)}`],
  ])("refuses %s", (_name, raw) => {
    expect(parseDeepLink(raw, ORIGIN)).toBeNull();
  });

  it.each([[undefined], [null], [42], [{ href: "troskovnik://open/x" }]])(
    "refuses a non-string (%p)",
    (raw) => {
      expect(parseDeepLink(raw, ORIGIN)).toBeNull();
    },
  );

  it("never yields a URL off the origin, whatever follows the host", () => {
    const tails = ["/", "//", "/@", "/:", "?", "#", "/%40", "/;", "/~", "/.x"];
    for (const tail of tails) {
      const result = parseDeepLink(`troskovnik://open${tail}evil.example`, ORIGIN);
      if (result !== null) {
        expect(new URL(result).origin).toBe(ORIGIN);
      }
    }
  });
});

describe("findDeepLinkArgument", () => {
  it("finds the link among Chromium's switches", () => {
    expect(
      findDeepLinkArgument([
        "C:\\Program Files\\Troškovnik\\Troskovnik.exe",
        "--allow-file-access-from-files",
        "TROSKOVNIK://open/accounts",
      ]),
    ).toBe("TROSKOVNIK://open/accounts");
  });

  it("answers undefined when there is none", () => {
    expect(findDeepLinkArgument(["Troskovnik.exe", "--quit"])).toBeUndefined();
  });
});
