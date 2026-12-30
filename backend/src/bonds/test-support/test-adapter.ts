import {
  BenchmarkFetchError,
  BondAdapter,
  BondProgramDefinition,
} from "../bond-adapter";
import { registerCalendar } from "../domain/calendar-registry";
import { testCalendar } from "./test-calendar";

/** Tenor in months of each fixture program, for the series-code grammar below. */
const TENOR_MONTHS: Record<string, number> = {
  OTS: 3,
  ROR: 12,
  DOR: 24,
  TOS: 36,
  COI: 48,
  ROS: 72,
  EDO: 120,
  ROD: 144,
};

const programs: readonly BondProgramDefinition[] = Object.keys(TENOR_MONTHS)
  .sort()
  .map((programCode) => ({
    issuerCountryCode: "PL",
    issuerCode: "PL_MF",
    programCode,
    currency: "PLN",
    faceValue: "100.00",
    ...(programCode === "EDO" ? { infoUrl: "https://example.test/edo" } : {}),
  }));

/**
 * A minimal adapter for service specs. Its only series source is the fixture
 * grammar `<PROGRAM><MM><YY>` (maturity month and year); nothing is fetched.
 */
export const TEST_BOND_ADAPTER: BondAdapter = {
  countryCode: "PL",
  specDoc: "docs/specs/none.md",
  timezone: "UTC",
  seriesValidFrom: "2024-01",
  registerCalendars: (registry) => registerCalendar(registry, testCalendar),
  benchmarks: [
    ["PL_NBP_REFERENCE", "STEP"],
    ["PL_CPI_GUS_YOY", "MONTHLY"],
  ].map(([code, kind]) => ({
    code,
    kind: kind as "STEP" | "MONTHLY",
    publisher: "test",
    sourceUrl: "https://example.test/benchmark",
    hosts: ["example.test"],
    unit: "RATE_FRACTION" as const,
    providerId: "nbp" as const,
  })),
  programs,
  seriesProviderId: "obligacjeskarbowe",
  fetchSeries: () => Promise.reject(new Error("test adapter fetches nothing")),
  seriesCodeFor: (programCode, saleDate) => {
    if (!Object.prototype.hasOwnProperty.call(TENOR_MONTHS, programCode))
      return null;
    const total =
      Number(saleDate.slice(0, 4)) * 12 +
      (Number(saleDate.slice(5, 7)) - 1) +
      TENOR_MONTHS[programCode];
    const month = String((total % 12) + 1).padStart(2, "0");
    const year = String(Math.floor(total / 12) % 100).padStart(2, "0");
    return `${programCode}${month}${year}`;
  },
  async fetchBenchmark(code) {
    throw new BenchmarkFetchError(`The test adapter has no benchmark ${code}`);
  },
};
