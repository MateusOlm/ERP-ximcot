export type BankAccountProps = {
  id: string;
  bank: string;
};

export class BankAccount {
  private constructor(private props: BankAccountProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    bank: string
  ) {
    return new BankAccount({
      id,
      bank
    });
  }

  public get id(): string {
    return this.props.id;
  }
  
  public get bank(): string {
    return this.props.bank;
  }
}
