import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";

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
    const index = this.items.findIndex(({ code }) => code === product.code);
    if (index >= 0) this.items[index] = product;
    return product;
  }

  async list(): Promise<Product[]> {
    return [...this.items];
  }

  async findByCode(code: string): Promise<Product> {
    return this.items.find((product) => product.code === code)!;
  }
}
