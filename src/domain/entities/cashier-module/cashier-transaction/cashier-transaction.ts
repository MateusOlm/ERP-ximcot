import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { isoDate } from "@/domain/entities/field-format";

export type CashierTransactionProps = {
  id: string;
  instant: string;
  value: number;

  transactionType: TransactionMethod | string;
};

export class CashierTransaction {
  private static readonly applicationModuleName = cashierModuleName;
  private constructor(private props: CashierTransactionProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string = new Date().toISOString(),
    value: number,
    transactionType: TransactionMethod | string,
  ) {
    if (value < 0) {
      throw new RangeError("The transaction value cannot be negative");
    }

    return new CashierTransaction({ id, instant: isoDate(instant), value, transactionType });
  }

  public get id() {
    return this.props.id;
  }

  public get instant() {
    return this.props.instant;
  }

  public get value() {
    return this.props.value;
  }

  public get transactionType() {
    return this.props.transactionType;
  }

  public get transactionTypeForeignId() {
    return typeof this.props.transactionType === "string"
      ? this.props.transactionType
      : this.props.transactionType.id;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
