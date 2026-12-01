import { ListQuery } from "@/domain/list-query";
import { Product } from "@/domain/entities/product-module/product/product";

export type ProductListFilters = ListQuery & {
  code?: string;
  description?: string;
  isEnable?: boolean;
  manufactorForeignId?: string;
  productTypeForeignId?: string;
};

export interface ProductGateway {
  save(product: Product): Promise<Product>;
  update(product: Product): Promise<Product>;
  list(companyForeignId: string, filters?: ProductListFilters): Promise<Product[]>;
  findById(id: string, companyForeignId: string): Promise<Product>;
  findByCode(code: string, companyForeignId: string): Promise<Product>;
  findLastProductCode(companyForeignId: string): Promise<string>;
}
