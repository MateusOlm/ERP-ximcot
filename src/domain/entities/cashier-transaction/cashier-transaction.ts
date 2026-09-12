export type CashierTransactionProps = {
  id: string;
  instant: string;
  value: number;
  transactionTypeForeignId: string;
}

export class CashierTransaction {
  private constructor(private props: CashierTransactionProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string = Date.now().toString(),
    value: number,
    transactionTypeForeignId: string,
  ) {
    return new CashierTransaction({id, instant, value, transactionTypeForeignId});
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
  
  public get transactionTypeForeignId() {
    return this.props.transactionTypeForeignId;
  }
}