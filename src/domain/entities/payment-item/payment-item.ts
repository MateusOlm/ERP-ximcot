export type PaymentItemProps = {
  id: string
  orderForeignId: string;
  paymentForeignId: string;
  paymentTypeForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export default class PaymentItem {
  private constructor(private props: PaymentItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderForeignId: string,
    paymentForeignId: string,
    paymentTypeForeignId: string,
    paymentDate: string,
    installmentPrice: number,
    isPaid: string,
  ) {
    return new PaymentItem({
      id,
      orderForeignId,
      paymentForeignId,
      paymentTypeForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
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

  public get installmentPrice(): number {
    return this.props.installmentPrice;
  }

  public get isPaid(): string {
    return this.props.isPaid;
  }
}