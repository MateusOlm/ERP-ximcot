import { Branch } from "../branch/branch";
import { Operation } from "../operation/operation";
import { OrderItem } from "../order-item/order-item";
import { Client } from "../partner/client/client";
import { Seller } from "../seller/seller";

export type OrderProps = {
  id: string;
  orderNumber: number;
  invoiceForeignId: string | null;
  
  seller: Seller;
  client: Client;
  operation: Operation;
  orderItems: OrderItem[];
  branch: Branch;
};

export class Order {
  private constructor(private props: OrderProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderNumber: number,
    invoiceForeignId: string | null,
    seller: Seller,
    client: Client,
    operation: Operation,
    orderItems: OrderItem[] = [],
    branch: Branch,
  ) {
    return new Order({
      id,
      orderNumber,
      invoiceForeignId,
      seller,
      client,
      operation,
      orderItems,
      branch,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get orderNumber(): number {
    return this.props.orderNumber;
  }

  public get invoiceForeignId(): string | null {
    return this.props.invoiceForeignId;
  }

  public get seller(): Seller {
    return this.props.seller;
  }

  public get operation(): Operation {
    return this.props.operation;
  }

  public get client(): Client {
    return this.props.client;
  }

  public get orderItems(): OrderItem[] {
    return this.props.orderItems;
  }

  public get branch(): Branch {
    return this.props.branch;
  }
}
