import { OrderItem } from "../order-item/order-item";
import { Client } from "../partner/client/client";
import { Seller } from "../seller/seller";

export type OrderProps = {
  id: string;
  orderNumber: number;
  
  seller: Seller;
  client: Client;
  orderItems: OrderItem[];
};

export class Order {
  private constructor(private props: OrderProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderNumber: number,
    seller: Seller,
    client: Client,
    orderItems: OrderItem[] = [],
  ) {
    return new Order({
      id,
      orderNumber,
      seller,
      client,
      orderItems
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get orderNumber(): number {
    return this.props.orderNumber;
  }

  public get seller(): Seller {
    return this.props.seller;
  }

  public get client(): Client {
    return this.props.client;
  }

  public get orderItems(): OrderItem[] {
    return this.props.orderItems;
  }
}
