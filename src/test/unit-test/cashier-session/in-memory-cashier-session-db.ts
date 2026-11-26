import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";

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

  async list(branchForeignId: string): Promise<CashierSession[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId);
  }

  async findById(
    id: string,
    branchForeignId: string,
    userForeignId?: string,
  ): Promise<CashierSession> {
    return this.items.find(
      (item) =>
        item.id === id &&
        item.branch.id === branchForeignId &&
        (userForeignId === undefined || item.user.id === userForeignId),
    )!;
  }

  async findLastCashierByUsername(
    username: string,
    branchForeignId: string,
  ): Promise<CashierSession> {
    return [...this.items]
      .reverse()
      .find(
        (item) =>
          item.user.username === username && item.branch.id === branchForeignId,
      )!;
  }
}
