export type DepositProps = {
  id: string;
  name: string;
};

export class Deposit {
  private constructor(private props: DepositProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
  ) {
    return new Deposit({ id, name });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }
}
