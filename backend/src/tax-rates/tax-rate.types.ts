/** Written again only in the CHECK constraints of `database/schema.sql`. */
export const TAX_RATE_KINDS = ["tax", "contribution"] as const;
export type TaxRateKind = (typeof TAX_RATE_KINDS)[number];

export const TAX_RATE_PAYERS = ["employee", "employer", "both"] as const;
export type TaxRatePayer = (typeof TAX_RATE_PAYERS)[number];

export const TAX_RATE_CODE_MAX_LENGTH = 40;
export const TAX_RATE_NAME_MAX_LENGTH = 150;
export const TAX_RATE_NOTE_MAX_LENGTH = 500;
export const TAX_RATE_AMOUNT_MAX = 1_000_000_000_000;
export const MAX_TAX_RATES_PER_USER = 500;
