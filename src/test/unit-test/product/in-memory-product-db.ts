import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";

export class InMemoryProductDb implements ProductGateway {
  private constructor(public readonly items: Product[]) {}

  public static create(startProductDb: Product[] = []) {
    return new InMemoryProductDb([...startProductDb]);
  }

  async save(product: Product): Promise<Product> {
    this.items.push(product);
    return product;
  }

  async update(product: Product): Promise<Product> {
    const index = this.items.findIndex(
      (item) =>
        item.code === product.code && item.company.id === product.company.id,
    );
    if (index >= 0) this.items[index] = product;
    return product;
  }

  async list(companyForeignId: string): Promise<Product[]> {
    return this.items.filter(
      (product) => product.company.id === companyForeignId,
    );
  }

  async findById(id: string, companyForeignId?: string): Promise<Product> {
    return this.items.find(
      (product) =>
        product.id === id &&
        (companyForeignId === undefined || product.company.id === companyForeignId),
    )!;
  }

  async findLastProductCode(companyForeignId: string): Promise<string> {
    const codes = this.items
      .filter((product) => product.company.id === companyForeignId && /^[0-9]+$/.test(product.code))
      .map((product) => BigInt(product.code));
    return codes.length ? codes.reduce((max, code) => code > max ? code : max).toString() : "";
  }

  async findByCode(code: string, companyForeignId?: string): Promise<Product> {
    return this.items.find(
      (product) =>
        product.code === code &&
        (companyForeignId === undefined || product.company.id === companyForeignId),
    )!;
  }
}
