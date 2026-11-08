import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";

export class InMemoryProductTypeDb implements ProductTypeGateway {
  private constructor(public readonly items: ProductType[]) {}

  public static create(items: ProductType[] = []) {
    return new InMemoryProductTypeDb([...items]);
  }

  async save(entity: ProductType): Promise<ProductType> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: ProductType): Promise<ProductType> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<ProductType[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<ProductType> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
