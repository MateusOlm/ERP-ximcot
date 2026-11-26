import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { orderItemsTable } from "../../schema/order-item.schema";
import { mapOrderItem, OrderItemQueryProps } from "./order-mapper";

type QueryProps = OrderItemQueryProps;
const itemWith = {
  product: { with: { company: true, manufactor: true, productType: true, tax: true } },
} as const;

export class OrderItemRepositoryDrizzle implements OrderItemsGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new OrderItemRepositoryDrizzle(drizzle); }
  async save(entity: OrderItem): Promise<OrderItem> {
    await this.drizzle.insert(orderItemsTable).values({
      id: entity.id,
      orderForeignId: entity.orderForeignId,
      sellingPrice: entity.sellingPrice,
      discount: entity.discount,
      quantity: entity.quantity,
      productForeignId: entity.product.id,
    });
    return entity;
  }
  async update(entity: OrderItem): Promise<OrderItem> {
    await this.drizzle.update(orderItemsTable).set({
      orderForeignId: entity.orderForeignId,
      sellingPrice: entity.sellingPrice,
      discount: entity.discount,
      quantity: entity.quantity,
      productForeignId: entity.product.id,
    }).where(eq(orderItemsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<OrderItem[]> {
    const query = await this.drizzle.query.orderItemsTable.findMany({ with: itemWith });
    return query.map((item) => this.presentOutput(item));
  }
  async listByOrderFk(orderForeignId: string): Promise<OrderItem[]> {
    const query = await this.drizzle.query.orderItemsTable.findMany({ where: { orderForeignId }, with: itemWith });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<OrderItem> {
    const query = await this.drizzle.query.orderItemsTable.findFirst({ where: { id }, with: itemWith });
    return this.presentOutput(query);
  }
  async deleteOrderItem(id: string): Promise<boolean> {
    const deleted = await this.drizzle.delete(orderItemsTable)
      .where(eq(orderItemsTable.id, id))
      .returning({ id: orderItemsTable.id });
    return deleted.length > 0;
  }
  private presentOutput(query: QueryProps | undefined): OrderItem {
    if (!query) return query as never;
    return mapOrderItem(query);
  }
}
