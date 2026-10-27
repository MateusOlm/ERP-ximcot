import { TransactionMethod } from "../transaction-method/transaction-method";

export type CashierTransactionProps = {
  id: string;
  instant: string;
  value: number;
  
  transactionType: TransactionMethod;
}

export class CashierTransaction {
  private constructor(private props: CashierTransactionProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string = Date.now().toString(),
    value: number,
    transactionType: TransactionMethod,
  ) {
    return new CashierTransaction({id, instant, value, transactionType});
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
}