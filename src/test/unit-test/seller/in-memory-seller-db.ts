import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";

export class InMemorySellerDb implements SellerGateway {
  private constructor(public readonly items: Seller[]) {}

  public static create(items: Seller[] = []) {
    return new InMemorySellerDb([...items]);
  }

  async save(entity: Seller): Promise<Seller> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Seller): Promise<Seller> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Seller[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Seller> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }

  async findByDocument(document: string): Promise<Seller> {
    return this.items.find((item) => item.document === document)!;
  }
}
