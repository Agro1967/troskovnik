import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";
import { QueryFailedError } from "typeorm";
import { createScopedDbMocks } from "../test-helpers/scoped-db-testing";
import { DEFAULT_TAX_RATES } from "./tax-rate-defaults";
import { TAX_RATE_UNIQUE_INDEX, TaxRate } from "./entities/tax-rate.entity";
import { TaxRatesService } from "./tax-rates.service";

jest.mock("../common/db/scoped-db", () =>
  jest.requireActual("../test-helpers/scoped-db-testing").scopedDbMockModule(),
);

const USER = "user-1";
const AT = new Date("2026-12-30T12:00:00Z");

const row = (over: Partial<TaxRate> = {}): TaxRate => ({
  id: "r-1",
  userId: USER,
  code: "PIO",
  name: "Penzijsko",
  kind: "contribution",
  payer: "employee",
  rate: 14,
  amount: null,
  validFrom: "2026-01-01",
  validTo: null,
  note: null,
  createdAt: AT,
  updatedAt: AT,
  ...over,
});

function uniqueViolation(): QueryFailedError {
  const error = new QueryFailedError("INSERT", [], new Error("duplicate"));
  Object.assign(error, {
    driverError: { code: "23505", constraint: TAX_RATE_UNIQUE_INDEX },
  });
  return error;
}

describe("TaxRatesService", () => {
  let service: TaxRatesService;
  let repo: Record<string, jest.Mock>;
  let insertQb: Record<string, jest.Mock>;

  beforeEach(() => {
    insertQb = {
      insert: jest.fn().mockReturnThis(),
      values: jest.fn().mockReturnThis(),
      orIgnore: jest.fn().mockReturnThis(),
      execute: jest.fn().mockResolvedValue(undefined),
    };
    repo = {
      count: jest.fn().mockResolvedValue(3),
      find: jest.fn().mockResolvedValue([row()]),
      findOne: jest.fn().mockResolvedValue(row()),
      create: jest.fn((data) => ({ ...data })),
      save: jest.fn((data) => Promise.resolve(row(data))),
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
      createQueryBuilder: jest.fn(() => insertQb),
    };
    const scoped = createScopedDbMocks([[TaxRate, repo]]);
    service = new TaxRatesService(scoped.dataSource as never);
  });

  describe("list", () => {
    it("answers the rows without the owner and with numbers", async () => {
      repo.find.mockResolvedValue([
        row({ rate: "5.1500" as unknown as number }),
      ]);
      const [first] = await service.list(USER);
      expect(first.rate).toBe(5.15);
      expect(first).not.toHaveProperty("userId");
      expect(insertQb.execute).not.toHaveBeenCalled();
    });

    it("seeds the Serbian defaults for a person with no rows", async () => {
      repo.count.mockResolvedValue(0);
      await service.list(USER);
      const seeded = insertQb.values.mock.calls[0][0] as TaxRate[];
      expect(seeded).toHaveLength(DEFAULT_TAX_RATES.length);
      expect(seeded.every((s) => s.userId === USER)).toBe(true);
      expect(insertQb.orIgnore).toHaveBeenCalled();
    });
  });

  describe("defaults", () => {
    const find = (code: string, payer: string) =>
      DEFAULT_TAX_RATES.find((d) => d.code === code && d.payer === payer);

    it("holds the rates the task names", () => {
      expect(find("PIO", "employee")?.rate).toBe(14);
      expect(find("ZDRAVSTVO", "employee")?.rate).toBe(5.15);
      expect(find("NEZAPOSLENOST", "employee")?.rate).toBe(0.75);
      expect(find("PIO", "employer")?.rate).toBe(10);
      expect(find("ZDRAVSTVO", "employer")?.rate).toBe(5.15);
      expect(find("POREZ_NA_ZARADE", "employee")?.rate).toBe(10);
    });

    it("gives every row a rate or an amount, and no duplicate key", () => {
      for (const d of DEFAULT_TAX_RATES) {
        expect(d.rate !== null || d.amount !== null).toBe(true);
      }
      const keys = DEFAULT_TAX_RATES.map(
        (d) => `${d.code}|${d.payer}|${d.validFrom}`,
      );
      expect(new Set(keys).size).toBe(keys.length);
    });
  });

  describe("create", () => {
    const dto = {
      code: "PIO",
      name: "Penzijsko",
      kind: "contribution" as const,
      payer: "employee" as const,
      rate: 14,
      validFrom: "2027-01-01",
    };

    it("stores it as the caller's", async () => {
      await service.create(USER, dto);
      expect(repo.save).toHaveBeenCalledWith(
        expect.objectContaining({ ...dto, userId: USER, amount: null }),
      );
    });

    it("refuses a row with neither a rate nor an amount", async () => {
      await expect(
        service.create(USER, { ...dto, rate: null }),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(repo.save).not.toHaveBeenCalled();
    });

    it("refuses an end date before the start date", async () => {
      await expect(
        service.create(USER, { ...dto, validTo: "2026-12-31" }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it("answers 409 on the same code, payer and start date", async () => {
      repo.save.mockRejectedValue(uniqueViolation());
      await expect(service.create(USER, dto)).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it("refuses past the per-person limit", async () => {
      repo.count.mockResolvedValue(500);
      await expect(service.create(USER, dto)).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });
  });

  describe("update", () => {
    it("changes the fields sent and keeps the rest", async () => {
      await service.update(USER, "r-1", { rate: 15 });
      expect(repo.findOne).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: "r-1", userId: USER } }),
      );
      expect(repo.save).toHaveBeenCalledWith(
        expect.objectContaining({ code: "PIO", rate: 15 }),
      );
    });

    it("checks the merged row, so clearing the only figure is refused", async () => {
      await expect(
        service.update(USER, "r-1", { rate: null }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it("answers 404 for a row that is not the caller's", async () => {
      repo.findOne.mockResolvedValue(null);
      await expect(
        service.update(USER, "x", { rate: 1 }),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe("remove", () => {
    it("deletes by id and owner", async () => {
      await service.remove(USER, "r-1");
      expect(repo.delete).toHaveBeenCalledWith({ id: "r-1", userId: USER });
    });

    it("answers 404 when nothing was deleted", async () => {
      repo.delete.mockResolvedValue({ affected: 0 });
      await expect(service.remove(USER, "r-1")).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });
});
