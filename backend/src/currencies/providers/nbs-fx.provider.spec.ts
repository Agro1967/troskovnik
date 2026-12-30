import { NbsFxProvider } from "./nbs-fx.provider";
import { ProviderHealthService } from "../../provider-health/provider-health.service";

function mockFetch(body: unknown, ok = true) {
  const fn = jest.fn().mockResolvedValue({ ok, json: async () => body });
  global.fetch = fn as unknown as typeof fetch;
  return fn;
}

const health = {
  assertAvailable: jest.fn().mockReturnValue("open-gate"),
  recordSuccess: jest.fn(),
  recordFailure: jest.fn().mockReturnValue(true),
  releaseProbe: jest.fn(),
  logFailure: jest.fn(),
} as unknown as ProviderHealthService;

describe("NbsFxProvider", () => {
  const provider = new NbsFxProvider(health);

  it("returns dinars per unit, dividing by parity", async () => {
    mockFetch({
      code: "JPY",
      date: "2026-12-29",
      parity: 100,
      exchange_middle: 75,
    });
    const found = await provider.fetchLatest("JPY", ["RSD"]);
    expect(found?.get("RSD")).toEqual({
      from: "JPY",
      to: "RSD",
      date: "2026-12-29",
      rate: 0.75,
    });
  });

  it("inverts when the dinar is the base", async () => {
    mockFetch({
      code: "EUR",
      date: "2026-12-29",
      parity: 1,
      exchange_middle: 117.5,
    });
    const found = await provider.fetchLatest("RSD", ["EUR"]);
    expect(found?.get("EUR")?.from).toBe("RSD");
    expect(found?.get("EUR")?.rate).toBeCloseTo(1 / 117.5, 10);
  });

  it("passes a non-dinar pair on without calling the network", async () => {
    const fn = mockFetch({});
    expect(await provider.fetchLatest("USD", ["EUR"])).toBeNull();
    expect(
      await provider.fetchDailySeries("USD", "EUR", "2026-12-01", "2026-12-05"),
    ).toBeNull();
    expect(fn).not.toHaveBeenCalled();
  });

  it("answers null when the service fails", async () => {
    mockFetch({}, false);
    expect(await provider.fetchLatest("EUR", ["RSD"])).toBeNull();
  });

  it("builds a de-duplicated daily series inside the window", async () => {
    mockFetch({
      rates: [
        { date: "2026-12-02", parity: 1, exchange_middle: 117.4 },
        { date: "2026-12-01", parity: 1, exchange_middle: 117.3 },
        { date: "2026-11-01", parity: 1, exchange_middle: 100 },
      ],
    });
    const series = await provider.fetchDailySeries(
      "EUR",
      "RSD",
      "2026-12-01",
      "2026-12-02",
    );
    expect(series?.map((p) => p.date)).toEqual(["2026-12-01", "2026-12-02"]);
  });

  it("lists today's buying, middle and selling rates and drops retired currencies", async () => {
    mockFetch({
      rates: [
        {
          code: "USD",
          date: "2026-12-30",
          parity: 1,
          exchange_buy: 109,
          exchange_middle: 109.5,
          exchange_sell: 110,
        },
        { code: "ATS", date: "2026-12-30", parity: 1, exchange_middle: 8.5 },
        {
          code: "JPY",
          date: "2026-12-30",
          parity: 100,
          exchange_buy: 68,
          exchange_middle: 69,
          exchange_sell: 70,
        },
      ],
    });
    const list = await new NbsFxProvider(health).fetchList();
    expect(list?.date).toBe("2026-12-30");
    expect(list?.rows.map((r) => r.code)).toEqual(["JPY", "USD"]);
    expect(list?.rows[0]).toMatchObject({ parity: 100, buy: 68, sell: 70 });
  });

  it("gives null for the list when the source does not answer", async () => {
    mockFetch({}, false);
    await expect(new NbsFxProvider(health).fetchList()).resolves.toBeNull();
  });
});
