import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";

export class InMemoryDepositDb implements DepositGateway {
  private constructor(public readonly items: Deposit[]) {}

  public static create(items: Deposit[] = []) {
    return new InMemoryDepositDb([...items]);
  }

  async save(entity: Deposit): Promise<Deposit> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Deposit): Promise<Deposit> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(branchForeignId: string): Promise<Deposit[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId);
  }

  async findById(id: string, branchForeignId?: string): Promise<Deposit> {
    return this.items.find(
      (item) =>
        item.id === id &&
        (branchForeignId === undefined || item.branch.id === branchForeignId),
    )!;
  }
}
