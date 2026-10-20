export type PaymentProps = {
  id: string;
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
};

export class Payment {
  private constructor(private props: PaymentProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string,
    totalValue: number,
    bankAccountForeignId: string,
  ) {
    return new Payment({
      id, 
      instant,
      totalValue,
      bankAccountForeignId,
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

  public get bankAccountForeignId(): string {
    return this.props.bankAccountForeignId;
  }
}