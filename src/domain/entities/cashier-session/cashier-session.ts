import { Payment } from "../payment/payment";

export type CashierSessionProps = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
  userForeignId: string;

  payments: Payment[];
};

export class CashierSession {
  private constructor(private props: CashierSessionProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    openInstant: string = Date.now().toString(),
    closeInstant: string | null,
    money: number,
    userForeignId: string,
    payments: Payment[] = [],
  ) {
    return new CashierSession({ id, openInstant, closeInstant, money, userForeignId, payments });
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
  
  public get userForeignId() {
    return this.props.userForeignId;
  }
  
  public get payments() {
    return this.props.payments;
  }
}
