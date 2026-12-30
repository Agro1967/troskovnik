import { isCamtContent, parseCamt } from "./camt-parser";

const doc = (entries: string) => `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.02"><BkToCstmrStmt><Stmt>${entries}</Stmt></BkToCstmrStmt></Document>`;

const entry = (ind: string, amt: string, name: string, ref: string) => `
<Ntry><Amt Ccy="RSD">${amt}</Amt><CdtDbtInd>${ind}</CdtDbtInd>
<BookgDt><Dt>2026-03-05</Dt></BookgDt><AcctSvcrRef>${ref}</AcctSvcrRef>
<NtryDtls><TxDtls><RltdPties>
<Dbtr><Nm>${ind === "CRDT" ? name : "Ja"}</Nm></Dbtr>
<Cdtr><Nm>${ind === "DBIT" ? name : "Ja"}</Nm></Cdtr>
</RltdPties><RmtInf><Ustrd>Racun 12</Ustrd></RmtInf></TxDtls></NtryDtls></Ntry>`;

describe("camt.053 parser", () => {
  it("is recognised by its root element", () => {
    expect(isCamtContent(doc(""))).toBe(true);
    expect(isCamtContent("<OFX></OFX>")).toBe(false);
  });

  it("reads debits as negative, credits as positive, with the counterparty", () => {
    const r = parseCamt(
      doc(
        entry("DBIT", "1234.56", "Maxi doo", "A1") +
          entry("CRDT", "85000.00", "Poslodavac", "A2"),
      ),
    );
    expect(
      r.transactions.map((t) => [t.date, t.amount, t.payee, t.fitId]),
    ).toEqual([
      ["2026-03-05", -1234.56, "Maxi doo", "A1"],
      ["2026-03-05", 85000, "Poslodavac", "A2"],
    ]);
    expect(r.transactions[0].memo).toBe("Racun 12");
  });

  it("lists an entry with no readable date instead of dropping it", () => {
    const bad = entry("DBIT", "5.00", "X", "A3").replace("2026-03-05", "nope");
    const r = parseCamt(doc(bad));
    expect(r.transactions).toHaveLength(0);
    expect(r.unreadableDateRows).toHaveLength(1);
  });
});
