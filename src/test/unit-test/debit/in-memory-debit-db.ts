import { Debit } from "@/domain/entities/debit/debit";
import { DebitGateway } from "@/domain/entities/debit/debit.gateway";

export class InMemoryDebitDb implements DebitGateway {
  private constructor(public readonly items: Debit[]) {}

  public static create(items: Debit[] = []) {
    return new InMemoryDebitDb([...items]);
  }

  async save(entity: Debit): Promise<Debit> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Debit): Promise<Debit> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Debit[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Debit> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
