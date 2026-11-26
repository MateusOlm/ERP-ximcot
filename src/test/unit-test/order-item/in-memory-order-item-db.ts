import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";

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
    const index = this.items.findIndex((item) => item.id === entity.id);
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<OrderItem[]> {
    return [...this.items];
  }

  async findById(id: string): Promise<OrderItem> {
    return this.items.find((item) => item.id === id)!;
  }

  async listByOrderFk(id: string): Promise<OrderItem[]> {
    return this.items.filter((item) => item.orderForeignId === id);
  }

  async deleteOrderItem(id: string): Promise<boolean> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) return false;
    this.items.splice(index, 1);
    return true;
  }
}
