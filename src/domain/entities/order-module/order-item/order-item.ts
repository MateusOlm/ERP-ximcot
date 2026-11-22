import { orderModuleName } from "@/domain/entities/order-module/module-name";
import { Product } from "@/domain/entities/product-module/product/product";

export type OrderItemProps = {
  id: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;

  product: Product;
};

export class OrderItem {
  private static readonly applicationModuleName = orderModuleName;
  private constructor(private props: OrderItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderForeignId: string,
    sellingPrice: number,
    discount: number,
    quantity: number,
    product: Product,
  ) {
    return new OrderItem({
      id,
      orderForeignId,
      sellingPrice,
      discount,
      quantity,
      product,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get product(): Product {
    return this.props.product;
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

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
