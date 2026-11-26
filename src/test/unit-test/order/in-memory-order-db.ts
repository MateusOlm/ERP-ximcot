import { Order } from "@/domain/entities/order-module/order/order";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";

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

  async list(branchForeignId: string): Promise<Order[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId);
  }

  async listOrderWithoutInvoice(branchForeignId: string): Promise<Order[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId && item.invoiceForeignId === null);
  }

  async findById(id: string, branchForeignId: string): Promise<Order> {
    return this.items.find(
      (item) => item.id === id && item.branch.id === branchForeignId,
    )!;
  }

  async findByOrderNumber(
    number: number,
    branchForeignId: string,
  ): Promise<Order> {
    return this.items.find(
      (item) =>
        item.orderNumber === number && item.branch.id === branchForeignId,
    )!;
  }

  async findLastOrderNumberByBranch(branchForeignId: string): Promise<number> {
    return this.items
      .filter((item) => item.branch.id === branchForeignId)
      .reduce((last, item) => Math.max(last, item.orderNumber), 0);
  }
}
