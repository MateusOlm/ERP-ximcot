export type DepositItemProps = {
  depositForeignId: string;
  productForeignId: string;
  quantity: number;
};

export class DepositItem {
  private constructor(private props: DepositItemProps) {}

  public static create(
    depositForeignId: string,
    productForeignId: string,
    quantity: number,
  ) {
    return new DepositItem({ depositForeignId, productForeignId, quantity });
  }

  public get depositForeignId() {
    return this.props.depositForeignId;
  }

  public get productForeignId() {
    return this.props.productForeignId;
  }

  public get quantity() {
    return this.props.quantity;
  }
}
