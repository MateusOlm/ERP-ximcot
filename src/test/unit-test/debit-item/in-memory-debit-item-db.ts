import { DebitItem } from "@/domain/entities/debit-item/debit-item";
import { DebitItemGateway } from "@/domain/entities/debit-item/debit-item.gateway";

export class InMemoryDebitItemDb implements DebitItemGateway {
  private constructor(public readonly items: DebitItem[]) {}

  public static create(items: DebitItem[] = []) {
    return new InMemoryDebitItemDb([...items]);
  }

  async save(entity: DebitItem): Promise<DebitItem> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: DebitItem): Promise<DebitItem> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<DebitItem[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<DebitItem> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
