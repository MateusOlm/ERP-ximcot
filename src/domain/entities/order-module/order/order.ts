import { orderModuleName } from "@/domain/entities/order-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { Client } from "@/domain/entities/partner-module/partner/client/client";
import { Seller } from "@/domain/entities/order-module/seller/seller";
import { Deposit } from "../../invoice-module/deposit/deposit";

export type OrderProps = {
  id: string;
  orderNumber: number;
  invoiceForeignId: string | null;

  seller: Seller;
  client: Client;
  operation: Operation;
  orderItems: OrderItem[];
  deposit: Deposit;
  branch: Branch;
};

export class Order {
  private static readonly applicationModuleName = orderModuleName;
  private constructor(private props: OrderProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    orderNumber: number,
    invoiceForeignId: string | null,
    seller: Seller,
    client: Client,
    operation: Operation,
    orderItems: OrderItem[] = [],
    deposit: Deposit,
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
      deposit,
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

  public get deposit(): Deposit {
    return this.props.deposit;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
