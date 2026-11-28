import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { User } from "@/domain/entities/access-module/user/user";
import { isoDate, optionalIsoDate } from "@/domain/entities/field-format";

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
  private static readonly applicationModuleName = cashierModuleName;
  private constructor(private props: CashierSessionProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    openInstant: string = new Date().toISOString(),
    closeInstant: string | null,
    money: number,
    payments: Payment[] = [],
    cashierTransaction: CashierTransaction[] = [],
    branch: Branch,
    user: User,
  ) {
    return new CashierSession({
      id,
      openInstant: isoDate(openInstant),
      closeInstant: optionalIsoDate(closeInstant),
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

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
