export type TransactionMethodProps = {
  id: string;
  name: string;
  isIncome: boolean;
  isNegative: boolean;
};

export class TransactionMethod {
  private constructor(private props: TransactionMethodProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    isIncome: boolean,
    isNegative: boolean,
  ) {
    return new TransactionMethod({ id, name, isIncome, isNegative });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get isIncome() {
    return this.props.isIncome;
  }

  public get isNegative() {
    return this.props.isNegative;
  }
}
