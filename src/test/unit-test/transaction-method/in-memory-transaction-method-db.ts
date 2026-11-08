import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { TransactionMethodGateway } from "@/domain/entities/cashier-module/transaction-method/transaction-method.gateway";

export class InMemoryTransactionMethodDb implements TransactionMethodGateway {
  private constructor(public readonly items: TransactionMethod[]) {}

  public static create(items: TransactionMethod[] = []) {
    return new InMemoryTransactionMethodDb([...items]);
  }

  async save(entity: TransactionMethod): Promise<TransactionMethod> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: TransactionMethod): Promise<TransactionMethod> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<TransactionMethod[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<TransactionMethod> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
