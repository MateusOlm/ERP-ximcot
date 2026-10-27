import { BankAccount } from "../bank-account/bank-account";
import PaymentItem from "../payment-item/payment-item";

export type PaymentProps = {
  id: string;
  instant: string;
  totalValue: number;
  cashierSessionForeignId: string | null;

  paymentItems: PaymentItem[];
  bankAccount: BankAccount;
};

export class Payment {
  private constructor(private props: PaymentProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string,
    totalValue: number,
    paymentItems: PaymentItem[],
    bankAccount: BankAccount,
    cashierSessionForeignId: string | null,
  ) {
    return new Payment({
      id, 
      instant,
      totalValue,
      cashierSessionForeignId,
      paymentItems,
      bankAccount,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get instant(): string {
    return this.props.instant;
  }

  public get totalValue(): number {
    return this.props.totalValue;
  }

  public get cashierSessionForeignId(): string | null {
    return this.props.cashierSessionForeignId;
  }
  
  public get paymentItems(): PaymentItem[] {
    return this.props.paymentItems;
  }

  public get bankAccount(): BankAccount {
    return this.props.bankAccount;
  }
}