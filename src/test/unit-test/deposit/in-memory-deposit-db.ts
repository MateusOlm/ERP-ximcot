import { Deposit } from "@/domain/entities/deposit/deposit";
import { DepositGateway } from "@/domain/entities/deposit/deposit.gateway";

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

  async list(filter?: string): Promise<Deposit[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Deposit> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
