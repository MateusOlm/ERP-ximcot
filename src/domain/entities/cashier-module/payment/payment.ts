import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
import { BankAccount } from "@/domain/entities/cashier-module/bank-account/bank-account";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";

export type PaymentProps = {
  id: string;
  totalValue: number;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;

  paymentItems: PaymentItem[];
  bankAccount: BankAccount;
  branch: Branch;
};

export class Payment {
  private static readonly applicationModuleName = cashierModuleName;
  private constructor(private props: PaymentProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    totalValue: number,
    cashierSessionForeignId: string | null,
    invoiceForeignId: string,
    paymentItems: PaymentItem[],
    bankAccount: BankAccount,
    branch: Branch,
  ) {
    return new Payment({
      id,
      totalValue,
      cashierSessionForeignId,
      invoiceForeignId,
      paymentItems,
      bankAccount,
      branch,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get totalValue(): number {
    return this.props.totalValue;
  }

  public get cashierSessionForeignId(): string | null {
    return this.props.cashierSessionForeignId;
  }

  public get invoiceForeignId(): string {
    return this.props.invoiceForeignId;
  }

  public get paymentItems(): PaymentItem[] {
    return this.props.paymentItems;
  }

  public get bankAccount(): BankAccount {
    return this.props.bankAccount;
  }

  public get branch(): Branch {
    return this.props.branch;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
