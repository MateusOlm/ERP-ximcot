import { DepositItem } from "@/domain/entities/deposit-item/deposit-item";
import { DepositItemGateway } from "@/domain/entities/deposit-item/deposit-item.gateway";

export class InMemoryDepositItemDb implements DepositItemGateway {
  private constructor(public readonly items: DepositItem[]) {}

  public static create(items: DepositItem[] = []) {
    return new InMemoryDepositItemDb([...items]);
  }

  async save(entity: DepositItem): Promise<DepositItem> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: DepositItem): Promise<DepositItem> {
    const keys = ["depositForeignId","productForeignId"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<DepositItem[]> {
    return filter === undefined
      ? [...this.items]
      : this.items.filter((item) => (item as any)["depositForeignId"] === filter);
  }

  async findById(...values: string[]): Promise<DepositItem> {
    const keys = ["depositForeignId","productForeignId"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
