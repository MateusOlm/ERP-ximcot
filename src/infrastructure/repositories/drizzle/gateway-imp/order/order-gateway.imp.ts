import { listPagination, searchPattern } from "../../list-pagination";
import { Order } from "@/domain/entities/order-module/order/order";
import { OrderGateway, OrderListFilters } from "@/domain/entities/order-module/order/order.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { ordersTable } from "../../schema/order.schema";
import { mapOrder, OrderQueryProps } from "./order-mapper";

type QueryProps = OrderQueryProps;
const orderWith = {
  seller: true,
  client: { with: { partnerItems: { with: { partnerType: true } } } },
  operation: true,
  deposit: { with: { branch: { with: { company: true } } } },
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
      depositForeignId: entity.deposit.id,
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
      depositForeignId: entity.deposit.id,
      branchForeignId: entity.branch.id,
    }).where(eq(ordersTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string, filters: OrderListFilters = {}): Promise<Order[]> {
    const query = await this.drizzle.query.ordersTable.findMany({
      ...listPagination(filters),
      orderBy: { id: "asc" },
      where: {
        branchForeignId,
        ...(filters.orderNumber !== undefined ? { orderNumber: filters.orderNumber } : {}),
        ...(filters.clientForeignId !== undefined ? { clientForeignId: filters.clientForeignId } : {}),
        ...(filters.sellerForeignId !== undefined ? { sellerForeignId: filters.sellerForeignId } : {}),
        ...(filters.operationForeignId !== undefined ? { operationForeignId: filters.operationForeignId } : {}),
        ...(filters.search ? { OR: [
          { client: { name: { ilike: searchPattern(filters.search) } } },
          { seller: { name: { ilike: searchPattern(filters.search) } } },
          ...(Number.isSafeInteger(Number(filters.search)) ? [{ orderNumber: Number(filters.search) }] : []),
        ] } : {}),
      },
      with: orderWith,
    });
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
