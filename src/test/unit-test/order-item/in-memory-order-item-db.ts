import { OrderItem } from "@/domain/entities/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-item/order-item.gateway";

export class InMemoryOrderItemDb implements OrderItemsGateway {
  private constructor(public readonly items: OrderItem[]) {}

  public static create(items: OrderItem[] = []) {
    return new InMemoryOrderItemDb([...items]);
  }

  async save(entity: OrderItem): Promise<OrderItem> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: OrderItem): Promise<OrderItem> {
    const keys = ["productForeignId","orderForeignId"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<OrderItem[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<OrderItem> {
    const keys = ["productForeignId","orderForeignId"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
