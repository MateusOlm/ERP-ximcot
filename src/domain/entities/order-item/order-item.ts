export type OrderItemProps = {
  productForeignId: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
};

export class OrderItem {
  private constructor(private props: OrderItemProps) {}

  public static create(
    productForeignId: string,
    orderForeignId: string,
    sellingPrice: number,
    discount: number,
    quantity: number,
  ) {
    return new OrderItem({
      productForeignId,
      orderForeignId,
      sellingPrice,
      discount,
      quantity,
    });
  }

  public get productForeignId(): string {
    return this.props.productForeignId;
  }

  public get orderForeignId(): string {
    return this.props.orderForeignId;
  }

  public get sellingPrice(): number {
    return this.props.sellingPrice;
  }

  public get discount(): number {
    return this.props.discount;
  }

  public get quantity(): number {
    return this.props.quantity;
  }
}
