import { TaxRatesController } from "./tax-rates.controller";
import { TaxRatesService } from "./tax-rates.service";

describe("TaxRatesController", () => {
  const req = { user: { id: "user-1" } };
  const row = { id: "r-1", code: "PIO" };
  const service = {
    list: jest.fn().mockResolvedValue([row]),
    create: jest.fn().mockResolvedValue(row),
    update: jest.fn().mockResolvedValue(row),
    remove: jest.fn().mockResolvedValue(undefined),
  };
  const controller = new TaxRatesController(
    service as unknown as TaxRatesService,
  );

  it("takes the owner from the JWT on every route", async () => {
    const dto = {
      code: "PIO",
      name: "PIO",
      kind: "contribution" as const,
      payer: "employee" as const,
      rate: 14,
      validFrom: "2026-01-01",
    };
    await expect(controller.list(req)).resolves.toEqual([row]);
    await controller.create(req, dto);
    await controller.update(req, "r-1", { rate: 15 });
    await controller.remove(req, "r-1");
    expect(service.list).toHaveBeenCalledWith("user-1");
    expect(service.create).toHaveBeenCalledWith("user-1", dto);
    expect(service.update).toHaveBeenCalledWith("user-1", "r-1", { rate: 15 });
    expect(service.remove).toHaveBeenCalledWith("user-1", "r-1");
  });
});
