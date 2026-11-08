import { Tax } from "@/domain/entities/product-module/tax/tax";
import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";

export class InMemoryTaxDb implements TaxGateway {
  private constructor(public readonly items: Tax[]) {}

  public static create(items: Tax[] = []) {
    return new InMemoryTaxDb([...items]);
  }

  async save(entity: Tax): Promise<Tax> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Tax): Promise<Tax> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Tax[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Tax> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
