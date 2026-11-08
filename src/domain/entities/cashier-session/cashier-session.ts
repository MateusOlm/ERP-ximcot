import { Branch } from "../branch/branch";
import { CashierTransaction } from "../cashier-transaction/cashier-transaction";
import { Payment } from "../payment/payment";
import { User } from "../user/user";

export type CashierSessionProps = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;

  payments: Payment[];
  cashierTransaction: CashierTransaction[];
  branch: Branch;
  user: User;
};

export class CashierSession {
  private constructor(private props: CashierSessionProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    openInstant: string = Date.now().toString(),
    closeInstant: string | null,
    money: number,
    payments: Payment[] = [],
    cashierTransaction: CashierTransaction[] = [],
    branch: Branch,
    user: User,
  ) {
    return new CashierSession({
      id,
      openInstant,
      closeInstant,
      money,
      payments,
      cashierTransaction,
      branch,
      user,
    });
  }

  public get id() {
    return this.props.id;
  }

  public get openInstant() {
    return this.props.openInstant;
  }

  public get closeInstant() {
    return this.props.closeInstant;
  }

  public get money() {
    return this.props.money;
  }

  public get payments() {
    return this.props.payments;
  }

  public get cashierTransaction() {
    return this.props.cashierTransaction;
  }

  public get branch() {
    return this.props.branch;
  }

  public get user() {
    return this.props.user;
  }
}
