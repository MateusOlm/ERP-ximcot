export type PaymentItemProps = {
  id: string
  orderForeignId: string;
  paymentForeignId: string;
  paymentTypeForeignId: string;
  paymentDate: string;
  value: number;
  state: string;
};

export default class PaymentItem {
  private constructor(private props: PaymentItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderForeignId: string,
    paymentForeignId: string,
    paymentTypeForeignId: string,
    paymentDate: string,
    value: number,
    state: string,
  ) {
    return new PaymentItem({
      id,
      orderForeignId,
      paymentForeignId,
      paymentDate,
      value,
      state,
      paymentTypeForeignId,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get orderForeignId(): string {
    return this.props.orderForeignId;
  }

   public get paymentForeignId(): string {
    return this.props.paymentForeignId;
  }

  public get paymentTypeForeignId(): string {
    return this.props.paymentTypeForeignId;
  }

  public get paymentDate(): string {
    return this.props.paymentDate;
  }

  public get value(): number {
    return this.props.value;
  }

  public get state(): string {
    return this.props.state;
  }
}