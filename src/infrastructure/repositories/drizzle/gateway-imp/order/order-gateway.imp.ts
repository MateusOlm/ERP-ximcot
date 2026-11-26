import { Order } from "@/domain/entities/order-module/order/order";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { ordersTable } from "../../schema/order.schema";
import { mapOrder, OrderQueryProps } from "./order-mapper";

type QueryProps = OrderQueryProps;
const orderWith = {
  seller: true,
  client: { with: { partnerItems: { with: { partnerType: true } } } },
  operation: true,
  branch: { with: { company: true } },
  invoice: true,
  orderItems: {
    with: {
      product: { with: { company: true, manufactor: true, productType: true, tax: true } },
    },
  },
} as const;

export class OrderRepositoryDrizzle implements OrderGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new OrderRepositoryDrizzle(drizzle); }
  async save(entity: Order): Promise<Order> {
    await this.drizzle.insert(ordersTable).values({
      id: entity.id,
      orderNumber: entity.orderNumber,
      sellerForeignId: entity.seller.id,
      clientForeignId: entity.client.id,
      operationForeignId: entity.operation.id,
      branchForeignId: entity.branch.id,
    });
    return entity;
  }
  async update(entity: Order): Promise<Order> {
    await this.drizzle.update(ordersTable).set({
      orderNumber: entity.orderNumber,
      sellerForeignId: entity.seller.id,
      clientForeignId: entity.client.id,
      operationForeignId: entity.operation.id,
      branchForeignId: entity.branch.id,
    }).where(eq(ordersTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string): Promise<Order[]> {
    const query = await this.drizzle.query.ordersTable.findMany({ where: { branchForeignId }, with: orderWith });
    return query.map((item) => this.presentOutput(item));
  }
  async listOrderWithoutInvoice(branchForeignId: string): Promise<Order[]> {
    const query = await this.drizzle.query.ordersTable.findMany({
      where: { branchForeignId, invoice: false },
      with: orderWith,
    });
    return query.map((item) => this.presentOutput(item));
  }
  async findByOrderNumber(orderNumber: number, branchForeignId: string): Promise<Order> {
    const query = await this.drizzle.query.ordersTable.findFirst({ where: { orderNumber, branchForeignId }, with: orderWith });
    return this.presentOutput(query);
  }
  async findById(id: string, branchForeignId: string): Promise<Order> {
    const query = await this.drizzle.query.ordersTable.findFirst({ where: { id, branchForeignId }, with: orderWith });
    return this.presentOutput(query);
  }
  async findLastOrderNumberByBranch(branchForeignId: string): Promise<number> {
    const query = await this.drizzle.query.ordersTable.findMany({ where: { branchForeignId } });
    return query.reduce((last, order) => Math.max(last, order.orderNumber), 0);
  }
  private presentOutput(query: QueryProps | undefined): Order {
    if (!query) return query as never;
    return mapOrder(query);
  }
}
