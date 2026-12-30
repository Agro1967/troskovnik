import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from "class-validator";
import { sanitizedTrimmed } from "../../categories/dto/create-category-group.dto";
import { IsCalendarDate } from "../../common/validators/is-calendar-date.validator";
import { IsMoneyAmount } from "../../common/validators/is-money-amount.validator";
import { IsNoControlCharacters } from "../../email-receipts/mailbox/no-control-characters.validator";
import {
  TAX_RATE_AMOUNT_MAX,
  TAX_RATE_CODE_MAX_LENGTH,
  TAX_RATE_KINDS,
  TAX_RATE_NAME_MAX_LENGTH,
  TAX_RATE_NOTE_MAX_LENGTH,
  TAX_RATE_PAYERS,
  TaxRateKind,
  TaxRatePayer,
} from "../tax-rate.types";

/** An empty box means "no figure", as null does. */
const emptyAsNull = ({ value }: { value: unknown }) =>
  value === "" ? null : value;

const upperTrimmed = ({ value }: { value: unknown }) => {
  const clean = sanitizedTrimmed({ value });
  return typeof clean === "string" ? clean.toUpperCase() : clean;
};

const trimmedOrNull = ({ value }: { value: unknown }) =>
  emptyAsNull({ value: sanitizedTrimmed({ value }) });

export class CreateTaxRateDto {
  @ApiProperty({ example: "PIO", maxLength: TAX_RATE_CODE_MAX_LENGTH })
  @Transform(upperTrimmed)
  @IsString()
  @IsNotEmpty()
  @MaxLength(TAX_RATE_CODE_MAX_LENGTH)
  @IsNoControlCharacters()
  code: string;

  @ApiProperty({ maxLength: TAX_RATE_NAME_MAX_LENGTH })
  @Transform(sanitizedTrimmed)
  @IsString()
  @IsNotEmpty()
  @MaxLength(TAX_RATE_NAME_MAX_LENGTH)
  @IsNoControlCharacters()
  name: string;

  @ApiProperty({ enum: TAX_RATE_KINDS })
  @IsIn(TAX_RATE_KINDS)
  kind: TaxRateKind;

  @ApiProperty({ enum: TAX_RATE_PAYERS })
  @IsIn(TAX_RATE_PAYERS)
  payer: TaxRatePayer;

  @ApiPropertyOptional({ example: 14, nullable: true, description: "Percent" })
  @Transform(emptyAsNull)
  @IsOptional()
  @ValidateIf((_o, v) => v !== null && v !== "")
  @IsMoneyAmount(4)
  @Min(0)
  @Max(100)
  rate?: number | null;

  @ApiPropertyOptional({
    example: 34221,
    nullable: true,
    description: "RSD: non-taxable amount or a contribution base",
  })
  @Transform(emptyAsNull)
  @IsOptional()
  @ValidateIf((_o, v) => v !== null && v !== "")
  @IsMoneyAmount(4)
  @Min(0)
  @Max(TAX_RATE_AMOUNT_MAX)
  amount?: number | null;

  @ApiProperty({ example: "2026-01-01" })
  @IsCalendarDate({ message: "validFrom must be a real YYYY-MM-DD date" })
  validFrom: string;

  @ApiPropertyOptional({ example: "2026-12-31", nullable: true })
  @Transform(emptyAsNull)
  @IsOptional()
  @ValidateIf((_o, v) => v !== null && v !== "")
  @IsCalendarDate({ message: "validTo must be a real YYYY-MM-DD date" })
  validTo?: string | null;

  @ApiPropertyOptional({ nullable: true, maxLength: TAX_RATE_NOTE_MAX_LENGTH })
  @Transform(trimmedOrNull)
  @IsOptional()
  @ValidateIf((_o, v) => v !== null)
  @IsString()
  @MaxLength(TAX_RATE_NOTE_MAX_LENGTH)
  @IsNoControlCharacters()
  note?: string | null;
}
