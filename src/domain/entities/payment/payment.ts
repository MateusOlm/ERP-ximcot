export type PaymentProps = {
  id: string;
  instant: string;
  totalValue: number;
};

export class Payment {
  private constructor(private props: PaymentProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string,
    totalValue: number,
  ) {
    return new Payment({
      id, 
      instant,
      totalValue,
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
}