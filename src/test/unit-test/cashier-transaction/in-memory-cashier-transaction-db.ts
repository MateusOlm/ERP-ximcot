import type { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";

export class InMemoryCashierTransactionDb implements CashierTransactionGateway {
  private constructor(public readonly items: CashierTransaction[]) {}

  public static create(items: CashierTransaction[] = []) {
    return new InMemoryCashierTransactionDb([...items]);
  }

  async save(entity: CashierTransaction): Promise<CashierTransaction> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: CashierTransaction): Promise<CashierTransaction> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<CashierTransaction[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<CashierTransaction> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}

export const openCashierSessionGateway = {
  findLastCashierByUsername: async () => ({ id: "session-1", closeInstant: null }) as CashierSession,
};
