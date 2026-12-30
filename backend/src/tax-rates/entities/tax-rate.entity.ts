import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";
import {
  TAX_RATE_CODE_MAX_LENGTH,
  TAX_RATE_NAME_MAX_LENGTH,
  TAX_RATE_NOTE_MAX_LENGTH,
  TaxRateKind,
  TaxRatePayer,
} from "../tax-rate.types";

/** One per person, code, payer and start date; declared in schema.sql. */
export const TAX_RATE_UNIQUE_INDEX = "uq_tax_rates_user_code_payer_from";

/** A DATE column read as `YYYY-MM-DD` text, never as an instant. */
const dateTransformer = {
  from: (value: string | Date | null): string | null => {
    if (!value) return null;
    if (typeof value === "string") return value;
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${value.getFullYear()}-${month}-${day}`;
  },
  to: (value: string | Date | null): string | Date | null => value,
};

/** A tax or contribution rate (a percentage), or an amount such as a base. */
@Entity("tax_rates")
export class TaxRate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "uuid", name: "user_id" })
  userId: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user?: User;

  @Column({ type: "varchar", length: TAX_RATE_CODE_MAX_LENGTH })
  code: string;

  @Column({ type: "varchar", length: TAX_RATE_NAME_MAX_LENGTH })
  name: string;

  @Column({ type: "varchar", length: 20 })
  kind: TaxRateKind;

  @Column({ type: "varchar", length: 20 })
  payer: TaxRatePayer;

  /** Percent, 0 to 100; null for a row that only carries an amount. */
  @Column({ type: "decimal", precision: 9, scale: 4, nullable: true })
  rate: number | null;

  /** RSD: the non-taxable amount or a contribution base. */
  @Column({ type: "decimal", precision: 24, scale: 8, nullable: true })
  amount: number | null;

  @Column({ type: "date", name: "valid_from", transformer: dateTransformer })
  validFrom: string;

  @Column({
    type: "date",
    name: "valid_to",
    nullable: true,
    transformer: dateTransformer,
  })
  validTo: string | null;

  @Column({ type: "varchar", length: TAX_RATE_NOTE_MAX_LENGTH, nullable: true })
  note: string | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
