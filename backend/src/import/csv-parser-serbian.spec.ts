import { parseCsv, CsvColumnMappingConfig } from "./csv-parser";

const config: CsvColumnMappingConfig = {
  date: 0,
  amount: 1,
  payee: 2,
  memo: 3,
  dateFormat: "DD/MM/YYYY",
  hasHeader: true,
  delimiter: ";",
};

describe("CSV from a Serbian bank", () => {
  const csv = [
    "Datum;Iznos;Primalac;Opis",
    '05.03.2026.;"-1.234,56";Maxi doo;Placanje karticom',
    '06.03.2026.;"85.000,00";Poslodavac doo;Zarada',
  ].join("\n");

  it("reads day-first dates with a trailing dot and 1.234,56 amounts", () => {
    const result = parseCsv(csv, config);
    expect(result.unreadableDateRows ?? []).toHaveLength(0);
    expect(result.unreadableAmountRows ?? []).toHaveLength(0);
    expect(result.transactions.map((t) => [t.date, t.amount])).toEqual([
      ["2026-03-05", -1234.56],
      ["2026-03-06", 85000],
    ]);
  });
});
