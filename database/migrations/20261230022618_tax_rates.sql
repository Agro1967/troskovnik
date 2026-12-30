-- Tax rates: the Serbian taxes and contributions a person works with, one row
-- per code, payer and start date, so a rate change adds a row instead of
-- overwriting history. `rate` is a percentage; `amount` (RSD) carries what is
-- not a rate: the non-taxable amount and the lowest/highest contribution base.
-- At least one of the two is set.
--
-- Rows are seeded per person on first read by the service, not here, so a
-- person who never opens the page has none. Expand only: a new table, with its
-- policy and its own enable (database/CLAUDE.md, row-level security rule 1).

CREATE TABLE IF NOT EXISTS tax_rates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    code VARCHAR(40) NOT NULL,
    name VARCHAR(150) NOT NULL,
    kind VARCHAR(20) NOT NULL,
    payer VARCHAR(20) NOT NULL,
    rate NUMERIC(9,4),
    amount NUMERIC(24,8),
    valid_from DATE NOT NULL,
    valid_to DATE,
    note VARCHAR(500),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT tax_rates_kind_check CHECK (kind IN ('tax', 'contribution')),
    CONSTRAINT tax_rates_payer_check CHECK (payer IN ('employee', 'employer', 'both')),
    CONSTRAINT tax_rates_rate_or_amount_check CHECK (rate IS NOT NULL OR amount IS NOT NULL),
    CONSTRAINT tax_rates_rate_range_check CHECK (rate IS NULL OR (rate >= 0 AND rate <= 100)),
    CONSTRAINT tax_rates_amount_check CHECK (amount IS NULL OR amount >= 0),
    CONSTRAINT tax_rates_period_check CHECK (valid_to IS NULL OR valid_to >= valid_from)
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_tax_rates_user_code_payer_from
    ON tax_rates (user_id, code, payer, valid_from);

DROP TRIGGER IF EXISTS update_tax_rates_updated_at ON tax_rates;
CREATE TRIGGER update_tax_rates_updated_at
  BEFORE UPDATE ON tax_rates
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP POLICY IF EXISTS tax_rates_isolation ON tax_rates;
CREATE POLICY tax_rates_isolation ON tax_rates
  USING (
    user_id = (SELECT app_current_user_id()) OR (SELECT app_bypass_rls())
  )
  WITH CHECK (
    user_id = (SELECT app_current_user_id()) OR (SELECT app_bypass_rls())
  );

ALTER TABLE tax_rates ENABLE ROW LEVEL SECURITY;
