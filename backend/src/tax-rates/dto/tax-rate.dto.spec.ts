import "reflect-metadata";
import { BadRequestException } from "@nestjs/common";
import { createGlobalValidationPipe } from "../../common/pipes/global-validation.pipe";
import { CreateTaxRateDto } from "./create-tax-rate.dto";
import { UpdateTaxRateDto } from "./update-tax-rate.dto";

const pipe = createGlobalValidationPipe();
const parse = (metatype: new () => object) => (value: unknown) =>
  pipe.transform(value, { type: "body", metatype });

const valid = {
  code: " pio ",
  name: "Penzijsko",
  kind: "contribution",
  payer: "employee",
  rate: 14,
  validFrom: "2026-01-01",
};

describe("CreateTaxRateDto", () => {
  const create = parse(CreateTaxRateDto);

  it("trims and upper-cases the code", async () => {
    await expect(create(valid)).resolves.toMatchObject({ code: "PIO" });
  });

  it("treats empty boxes as no figure", async () => {
    await expect(
      create({ ...valid, amount: "", validTo: "", note: "" }),
    ).resolves.toMatchObject({ amount: null, validTo: null, note: null });
  });

  it.each([
    ["a rate over 100", { rate: 100.5 }],
    ["a negative amount", { amount: -1 }],
    ["an unknown kind", { kind: "fee" }],
    ["an unknown payer", { payer: "state" }],
    ["a fake date", { validFrom: "2026-02-30" }],
    ["a fifth decimal", { rate: 5.12345 }],
    ["an unknown field", { userId: "x" }],
  ])("rejects %s", async (_label, over) => {
    await expect(create({ ...valid, ...over })).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});

describe("UpdateTaxRateDto", () => {
  it("accepts a single field", async () => {
    await expect(parse(UpdateTaxRateDto)({ rate: 15 })).resolves.toMatchObject({
      rate: 15,
    });
  });
});
