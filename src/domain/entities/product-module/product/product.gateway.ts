import { Product } from "@/domain/entities/product-module/product/product";

export interface ProductGateway {
  save(product: Product): Promise<Product>;
  update(product: Product): Promise<Product>;
  list(companyForeignId: string): Promise<Product[]>;
  findById(id: string, companyForeignId?: string): Promise<Product>;
  findByCode(code: string, companyForeignId?: string): Promise<Product>;
}
