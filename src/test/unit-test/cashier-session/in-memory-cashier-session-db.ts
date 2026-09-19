import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";
import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";

export class InMemoryCashierSessionDb implements CashierSessionGateway {
  private constructor(public readonly items: CashierSession[]) {}

  public static create(items: CashierSession[] = []) {
    return new InMemoryCashierSessionDb([...items]);
  }

  async save(entity: CashierSession): Promise<CashierSession> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: CashierSession): Promise<CashierSession> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<CashierSession[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<CashierSession> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
