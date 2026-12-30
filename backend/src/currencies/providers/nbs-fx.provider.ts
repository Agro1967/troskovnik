import { Injectable, Logger } from "@nestjs/common";
import {
  ProviderAdmission,
  ProviderHealthService,
} from "../../provider-health/provider-health.service";
import { isCalendarDate } from "../../common/validators/is-calendar-date.validator";
import { isRecord } from "../../common/helpers/is-record";
import { isPositiveFinite } from "../../common/helpers/is-positive-finite";
import { addDaysYMD, todayYMD } from "../../common/date-utils";
import {
  FxObservation,
  FxProviderName,
  FxRateProvider,
} from "./fx-provider.interface";

/** The id this adapter reports under. Must match `TRACKED_PROVIDERS`. */
export const NBS_PROVIDER = "nbs";

const RSD = "RSD";
const BASE_URL = "https://kurs.resenje.org/api/v1";
const TIMEOUT_MS = 15_000;
/** Largest `count` window asked per call; longer series are fetched in pieces. */
const WINDOW_DAYS = 365;
const CODE = /^[A-Z]{3}$/;

/** One line of the NBS exchange-rate list: dinars per `parity` units of `code`. */
export interface NbsListRow {
  readonly code: string;
  readonly parity: number;
  readonly buy: number;
  readonly middle: number;
  readonly sell: number;
}

export interface NbsList {
  readonly date: string;
  readonly rows: readonly NbsListRow[];
}

/**
 * Official middle exchange rates of the National Bank of Serbia (NBS), read
 * through kurs.resenje.org, a public no-key JSON mirror of the NBS web
 * service. Answers only pairs with the Serbian dinar on one side; every other
 * pair is passed on to the next provider (`null`).
 *
 * `exchange_middle` is dinars per `parity` units of the foreign currency
 * (parity is 100 for a few, e.g. JPY), so the observation is
 * `{ from: foreign, to: RSD, rate: middle / parity }`.
 * Every call goes through the `ProviderHealthService` breaker; a refused or
 * failed call is "did not answer".
 */
@Injectable()
export class NbsFxProvider implements FxRateProvider {
  readonly name: FxProviderName = "nbs";
  readonly source = "nbs";
  private readonly logger = new Logger(NbsFxProvider.name);

  constructor(private readonly health: ProviderHealthService) {}

  async carries(code: string): Promise<boolean> {
    return CODE.test(code.toUpperCase());
  }

  async fetchLatest(
    base: string,
    quotes: readonly string[],
  ): Promise<ReadonlyMap<string, FxObservation> | null> {
    // Not a dinar pair: not this provider's to answer, so the chain moves on.
    if (!quotes.some((quote) => this.foreignOf(base, quote) !== null)) {
      return null;
    }
    const found = new Map<string, FxObservation>();
    for (const quote of quotes) {
      const foreign = this.foreignOf(base, quote);
      if (foreign === null) continue;
      const body = await this.get(`currencies/${foreign}/rates/today`);
      if (body === null) return null;
      const point = this.toPoint(body, foreign);
      if (point === null) continue;
      found.set(quote, base.toUpperCase() === RSD ? this.invert(point) : point);
    }
    return found;
  }

  async fetchDailySeries(
    from: string,
    to: string,
    start: string,
    end: string,
  ): Promise<FxObservation[] | null> {
    if (!isCalendarDate(start) || !isCalendarDate(end)) {
      throw new Error(
        `NBS daily series needs YYYY-MM-DD bounds, got "${start}" and "${end}"`,
      );
    }
    const foreign = this.foreignOf(from, to);
    if (foreign === null) return null;
    const last = end < todayYMD() ? end : todayYMD();
    const points: FxObservation[] = [];
    // The count endpoint walks back from a date, so page from the end.
    for (let cursor = last; cursor >= start;) {
      const body = await this.get(
        `currencies/${foreign}/rates/${cursor}/count/${WINDOW_DAYS}`,
      );
      if (body === null) return null;
      const rows =
        isRecord(body) && Array.isArray(body.rates) ? body.rates : [];
      for (const row of rows) {
        const point = this.toPoint(row, foreign);
        // A day with no NBS list repeats the last known one (`date_from` earlier).
        if (point === null || point.date < start || point.date > last) continue;
        points.push(from.toUpperCase() === RSD ? this.invert(point) : point);
      }
      cursor = addDaysYMD(cursor, -WINDOW_DAYS);
    }
    const unique = new Map(points.map((p) => [p.date, p]));
    return [...unique.values()].sort((a, b) => a.date.localeCompare(b.date));
  }

  /**
   * The NBS list in force today (buy, middle, sell per currency), or `null`
   * when the mirror did not answer. Retired currencies carry only a middle
   * rate and are left out.
   */
  async fetchList(): Promise<NbsList | null> {
    const body = await this.get("rates/today");
    if (!isRecord(body) || !Array.isArray(body.rates)) return null;
    const rows: NbsListRow[] = [];
    let date = "";
    for (const row of body.rates) {
      if (!isRecord(row)) continue;
      const { code, parity, exchange_buy: buy, exchange_middle: middle } = row;
      const sell = row.exchange_sell;
      if (typeof code !== "string" || !CODE.test(code)) continue;
      if (
        ![buy, middle, sell].every(
          (n) => typeof n === "number" && isPositiveFinite(n),
        )
      )
        continue;
      if (isCalendarDate(row.date) && row.date > date) date = row.date;
      rows.push({
        code,
        parity: typeof parity === "number" && parity > 0 ? parity : 1,
        buy: buy as number,
        middle: middle as number,
        sell: sell as number,
      });
    }
    rows.sort((a, b) => a.code.localeCompare(b.code));
    return date === "" ? null : { date, rows };
  }

  /** The non-dinar side of a pair that has the dinar on exactly one side, else `null`. */
  private foreignOf(a: string, b: string): string | null {
    const x = a.toUpperCase();
    const y = b.toUpperCase();
    if (x === RSD && y !== RSD && CODE.test(y)) return y;
    if (y === RSD && x !== RSD && CODE.test(x)) return x;
    return null;
  }

  /** Foreign-to-dinar observation of one NBS record, or `null` when it has no usable middle rate. */
  private toPoint(row: unknown, foreign: string): FxObservation | null {
    if (!isRecord(row)) return null;
    const { date, exchange_middle: middle, parity } = row;
    if (!isCalendarDate(date)) return null;
    if (typeof middle !== "number" || !isPositiveFinite(middle)) return null;
    const units = typeof parity === "number" && parity > 0 ? parity : 1;
    return { from: foreign, to: RSD, date, rate: middle / units };
  }

  private invert(point: FxObservation): FxObservation {
    return {
      from: point.to,
      to: point.from,
      date: point.date,
      rate: 1 / point.rate,
    };
  }

  /** Parsed JSON body, or `null` for "did not answer" (a 404 is also `null`: nothing to store). */
  private async get(path: string): Promise<unknown | null> {
    let admission: ProviderAdmission;
    try {
      admission = this.health.assertAvailable(NBS_PROVIDER);
    } catch (error) {
      this.health.logFailure(this.logger, NBS_PROVIDER, path, error);
      return null;
    }
    try {
      const res = await fetch(`${BASE_URL}/${path}`, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { "User-Agent": "Troskovnik" },
      });
      if (!res.ok) {
        // The host answered, so it is up whatever it said.
        this.health.recordSuccess(NBS_PROVIDER);
        return null;
      }
      const body = await res.json();
      this.health.recordSuccess(NBS_PROVIDER);
      return body;
    } catch (error) {
      const counted = this.health.recordFailure(NBS_PROVIDER, error);
      if (!counted && admission === "probe") {
        this.health.releaseProbe(NBS_PROVIDER);
      }
      this.health.logFailure(this.logger, NBS_PROVIDER, path, error);
      return null;
    }
  }
}
