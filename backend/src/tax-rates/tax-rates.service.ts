import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { DataSource } from "typeorm";
import { isUniqueViolationOf } from "../categories/category-classification";
import { withScopedDb } from "../common/db/scoped-db";
import { tr } from "../i18n/translate";
import { DEFAULT_TAX_RATES } from "./tax-rate-defaults";
import { MAX_TAX_RATES_PER_USER } from "./tax-rate.types";
import { CreateTaxRateDto } from "./dto/create-tax-rate.dto";
import { UpdateTaxRateDto } from "./dto/update-tax-rate.dto";
import { TAX_RATE_UNIQUE_INDEX, TaxRate } from "./entities/tax-rate.entity";

/** A rate as every route answers it: never whose it is. */
export type TaxRateView = Omit<TaxRate, "userId" | "user">;

const toNumber = (v: number | string | null): number | null =>
  v === null || v === undefined ? null : Number(v);

function toView(row: TaxRate): TaxRateView {
  const { userId: _userId, user: _user, ...view } = row;
  return { ...view, rate: toNumber(row.rate), amount: toNumber(row.amount) };
}

@Injectable()
export class TaxRatesService {
  constructor(private readonly dataSource: DataSource) {}

  /**
   * Seeds the Serbian defaults when the person has no row at all.
   * shortcut: a person who deletes every row gets the defaults back, and a
   * restored backup does not carry the table; move to a per-user seeded flag
   * if either matters.
   */
  async list(userId: string): Promise<TaxRateView[]> {
    const rows = await withScopedDb(this.dataSource, async (m) => {
      const repo = m.getRepository(TaxRate);
      if ((await repo.count({ where: { userId } })) === 0) {
        await repo
          .createQueryBuilder()
          .insert()
          .values(DEFAULT_TAX_RATES.map((d) => ({ ...d, userId })))
          .orIgnore()
          .execute();
      }
      return repo.find({
        where: { userId },
        order: { code: "ASC", payer: "ASC", validFrom: "ASC" },
      });
    });
    return rows.map(toView);
  }

  async create(userId: string, dto: CreateTaxRateDto): Promise<TaxRateView> {
    return this.refusingDuplicate(() =>
      withScopedDb(this.dataSource, async (m) => {
        const repo = m.getRepository(TaxRate);
        if (
          (await repo.count({ where: { userId } })) >= MAX_TAX_RATES_PER_USER
        ) {
          throw new BadRequestException(
            tr(
              "errors.taxRates.limitReached",
              `You already have ${MAX_TAX_RATES_PER_USER} rates, the most that can be kept.`,
              { max: MAX_TAX_RATES_PER_USER },
            ),
          );
        }
        assertValid(dto);
        return toView(
          await repo.save(
            repo.create({
              rate: null,
              amount: null,
              validTo: null,
              note: null,
              ...dto,
              userId,
            }),
          ),
        );
      }),
    );
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateTaxRateDto,
  ): Promise<TaxRateView> {
    return this.refusingDuplicate(() =>
      withScopedDb(this.dataSource, async (m) => {
        const repo = m.getRepository(TaxRate);
        const row = await repo.findOne({
          where: { id, userId },
          lock: { mode: "pessimistic_write" },
        });
        if (!row) throw notFound();
        const next = { ...row, ...dto };
        assertValid(next);
        return toView(await repo.save(repo.create(next)));
      }),
    );
  }

  async remove(userId: string, id: string): Promise<void> {
    await withScopedDb(this.dataSource, async (m) => {
      const result = await m.getRepository(TaxRate).delete({ id, userId });
      if (!result.affected) throw notFound();
    });
  }

  /** The unique index decides, so two requests at once cannot both win. */
  private async refusingDuplicate<T>(write: () => Promise<T>): Promise<T> {
    try {
      return await write();
    } catch (error) {
      if (!isUniqueViolationOf(error, TAX_RATE_UNIQUE_INDEX)) throw error;
      throw new ConflictException(
        tr(
          "errors.taxRates.duplicate",
          "A rate with this code, payer and start date already exists.",
        ),
      );
    }
  }
}

/** Rules that span fields, so they hold for a partial update too. */
function assertValid(v: {
  rate?: number | null;
  amount?: number | null;
  validFrom: string;
  validTo?: string | null;
}): void {
  if ((v.rate ?? null) === null && (v.amount ?? null) === null) {
    throw new BadRequestException(
      tr("errors.taxRates.needsValue", "Enter a rate, an amount, or both."),
    );
  }
  if (v.validTo && v.validTo < v.validFrom) {
    throw new BadRequestException(
      tr(
        "errors.taxRates.periodReversed",
        "The end date cannot be before the start date.",
      ),
    );
  }
}

function notFound(): NotFoundException {
  return new NotFoundException(
    tr("errors.taxRates.notFound", "Tax rate not found"),
  );
}
