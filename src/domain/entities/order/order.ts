export type OrderProps = {
  id: string;
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
};

export class Order {
  private constructor(private props: OrderProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderNumber: number,
    sellerForeignId: string,
    clientForeignId: string,
  ) {
    return new Order({
      id,
      orderNumber,
      sellerForeignId,
      clientForeignId
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get orderNumber(): number {
    return this.props.orderNumber;
  }

  public get sellerForeignId(): string {
    return this.props.sellerForeignId;
  }

  public get clientForeignId(): string {
    return this.props.clientForeignId;
  }
}
