import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";

export class InMemoryOrderDb implements OrderGateway {
  private constructor(public readonly items: Order[]) {}

  public static create(items: Order[] = []) {
    return new InMemoryOrderDb([...items]);
  }

  async save(entity: Order): Promise<Order> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Order): Promise<Order> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Order[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Order> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
