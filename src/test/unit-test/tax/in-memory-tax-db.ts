import { Tax } from "@/domain/entities/product-module/tax/tax";
import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";

export const taxProduct = { id: "product-1" } as any;
export const taxProductGateway = {
  findById: async (id: string, companyForeignId: string) =>
    id === taxProduct.id && companyForeignId === "company-1"
      ? taxProduct
      : undefined,
} as any;
export const taxInput = {
  aliquotaIcms: 18,
  aliquotaIpi: 5,
  productOrigin: "national",
  taxConfiguration: "standard",
  productForeignId: taxProduct.id,
  companyForeignId: "company-1",
};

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

  async findByProductForeignId(productForeignId: string): Promise<Tax> {
    return this.items.find(
      (item) => item.productForeignId === productForeignId,
    )!;
  }
}
