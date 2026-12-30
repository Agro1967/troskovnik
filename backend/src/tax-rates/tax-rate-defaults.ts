import { TaxRate } from "./entities/tax-rate.entity";

type Seed = Pick<
  TaxRate,
  | "code"
  | "name"
  | "kind"
  | "payer"
  | "rate"
  | "amount"
  | "validFrom"
  | "validTo"
  | "note"
>;

const FROM = "2026-01-01";
const TO = "2026-12-31";
const LAW = "Zakon o doprinosima za obavezno socijalno osiguranje";
const GAZETTE = "Sl. glasnik RS 112/2025";

const rate = (
  code: string,
  name: string,
  kind: Seed["kind"],
  payer: Seed["payer"],
  value: number,
  note: string,
): Seed => ({
  code,
  name,
  kind,
  payer,
  rate: value,
  amount: null,
  validFrom: FROM,
  validTo: null,
  note,
});

/**
 * Serbian values in force for 2026. Rates come from the contributions law and
 * the personal income tax law; the amounts are the 2026 figures published in
 * the Official Gazette (checked 2026-12-30 on paragraf.rs). A person edits them
 * from the page; they are written once per person, on first read.
 */
export const DEFAULT_TAX_RATES: readonly Seed[] = [
  rate(
    "PIO",
    "Penzijsko i invalidsko osiguranje",
    "contribution",
    "employee",
    14,
    LAW,
  ),
  rate(
    "ZDRAVSTVO",
    "Zdravstveno osiguranje",
    "contribution",
    "employee",
    5.15,
    LAW,
  ),
  rate(
    "NEZAPOSLENOST",
    "Osiguranje za slučaj nezaposlenosti",
    "contribution",
    "employee",
    0.75,
    LAW,
  ),
  rate(
    "PIO",
    "Penzijsko i invalidsko osiguranje",
    "contribution",
    "employer",
    10,
    LAW,
  ),
  rate(
    "ZDRAVSTVO",
    "Zdravstveno osiguranje",
    "contribution",
    "employer",
    5.15,
    LAW,
  ),
  rate(
    "POREZ_NA_ZARADE",
    "Porez na zarade",
    "tax",
    "employee",
    10,
    "Zakon o porezu na dohodak građana",
  ),
  {
    code: "NEOPOREZIVI_IZNOS",
    name: "Neoporezivi iznos zarade (mesečno)",
    kind: "tax",
    payer: "employee",
    rate: null,
    amount: 34221,
    validFrom: FROM,
    validTo: TO,
    note: "Član 15a Zakona o porezu na dohodak građana; važi za puno radno vreme",
  },
  {
    code: "OSNOVICA_MIN",
    name: "Najniža mesečna osnovica doprinosa",
    kind: "contribution",
    payer: "both",
    rate: null,
    amount: 51297,
    validFrom: FROM,
    validTo: TO,
    note: GAZETTE,
  },
  {
    code: "OSNOVICA_MAX",
    name: "Najviša mesečna osnovica doprinosa",
    kind: "contribution",
    payer: "both",
    rate: null,
    amount: 732820,
    validFrom: FROM,
    validTo: TO,
    note: GAZETTE,
  },
];
