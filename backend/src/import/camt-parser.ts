/**
 * ISO 20022 camt.053 (bank-to-customer statement) parser. Serbian banks and
 * most European banks export statements in this XML format. It produces the
 * same result as the OFX parser, so the OFX import route serves both.
 *
 * shortcut: one account per file's first statement, reversal entries
 * (RvslInd) and entries with several transaction details are read as one row.
 */

import { isCalendarDate } from "../common/validators/is-calendar-date.validator";
import type { QifTransaction, QifParseResult } from "./qif-parser";
import { isPlainAmount } from "./amount-separators.util";
import { dropRepeatedFitIds } from "./ofx-parser";
import { MONEY_SCALE, roundMoney } from "../common/round.util";

const CAMT_ROOT = /<(?:\w+:)?BkToCstmrStmt[\s>]/i;

export function isCamtContent(content: string): boolean {
  return CAMT_ROOT.test(content);
}

function decodeXml(value: string): string {
  return value
    .replace(/&lt;/g, "")
    .replace(/&gt;/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/[<>]/g, "")
    .trim();
}

/** The inner text of the first `<tag>` in `xml`, ignoring a namespace prefix. */
function firstTag(xml: string, tag: string): string {
  const m = xml.match(
    new RegExp(
      `<(?:\\w+:)?${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</(?:\\w+:)?${tag}>`,
      "i",
    ),
  );
  return m ? m[1] : "";
}

function allTags(xml: string, tag: string): string[] {
  const out: string[] = [];
  const re = new RegExp(
    `<(?:\\w+:)?${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</(?:\\w+:)?${tag}>`,
    "gi",
  );
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) out.push(m[1]);
  return out;
}

function truncate(value: string, max: number): string {
  return value.length > max ? value.substring(0, max) : value;
}

function readDate(entry: string): string {
  const booking = firstTag(entry, "BookgDt") || firstTag(entry, "ValDt");
  const raw = (firstTag(booking, "Dt") || firstTag(booking, "DtTm")).trim();
  const date = raw.substring(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && isCalendarDate(date) ? date : "";
}

export function parseCamt(content: string): QifParseResult {
  const transactions: QifTransaction[] = [];
  const sampleDates: string[] = [];
  const unreadableDateRows: QifParseResult["unreadableDateRows"] = [];
  const unreadableAmountRows: QifParseResult["unreadableAmountRows"] = [];

  const entries = allTags(content, "Ntry");
  for (const [index, entry] of entries.entries()) {
    const amtMatch = entry.match(
      /<(?:\w+:)?Amt(?:\s[^>]*)?>\s*([^<]*?)\s*<\/(?:\w+:)?Amt>/i,
    );
    const rawAmount = amtMatch ? amtMatch[1] : "";
    const magnitude = isPlainAmount(rawAmount) ? parseFloat(rawAmount) : NaN;
    const debit = firstTag(entry, "CdtDbtInd").trim().toUpperCase() === "DBIT";
    const amount = debit ? -magnitude : magnitude;

    const details = firstTag(entry, "TxDtls") || entry;
    const parties = firstTag(details, "RltdPties");
    const counterparty = decodeXml(
      firstTag(firstTag(parties, debit ? "Cdtr" : "Dbtr"), "Nm"),
    );
    const remittance = decodeXml(
      allTags(firstTag(details, "RmtInf"), "Ustrd").join(" ") ||
        firstTag(entry, "AddtlNtryInf"),
    );
    const ref = decodeXml(
      firstTag(entry, "AcctSvcrRef") || firstTag(details, "AcctSvcrRef"),
    );

    const date = readDate(entry);
    const payee = truncate(counterparty || remittance, 255);
    if (!date) {
      unreadableDateRows!.push({
        rowNumber: index + 1,
        rawDate: truncate(
          firstTag(entry, "BookgDt").replace(/<[^>]*>/g, ""),
          50,
        ),
        amount: isNaN(amount) ? 0 : roundMoney(amount, MONEY_SCALE),
        payee,
      });
      continue;
    }
    if (isNaN(amount)) {
      unreadableAmountRows!.push({
        rowNumber: index + 1,
        rawAmount: truncate(rawAmount, 50),
        date,
        payee,
      });
      continue;
    }
    if (sampleDates.length < 3) sampleDates.push(date.replace(/-/g, ""));

    transactions.push({
      date,
      amount: roundMoney(amount, MONEY_SCALE),
      payee,
      memo: truncate(counterparty && remittance ? remittance : "", 5000),
      number: "",
      ...(ref ? { fitId: truncate(ref, 100) } : {}),
      cleared: true,
      reconciled: false,
      category: "",
      isTransfer: false,
      transferAccount: "",
      splits: [],
      security: "",
      action: "",
      price: 0,
      quantity: 0,
      commission: 0,
      tagNames: [],
    });
  }

  return {
    accountType: "CHEQUING",
    accountName: "",
    transactions: dropRepeatedFitIds(transactions),
    categories: [],
    transferAccounts: [],
    securities: [],
    detectedDateFormat: "YYYY-MM-DD",
    sampleDates,
    openingBalance: null,
    openingBalanceDate: null,
    ...(unreadableDateRows!.length > 0 ? { unreadableDateRows } : {}),
    ...(unreadableAmountRows!.length > 0 ? { unreadableAmountRows } : {}),
  };
}
