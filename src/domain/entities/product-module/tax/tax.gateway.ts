import { Tax } from "@/domain/entities/product-module/tax/tax";

export interface TaxGateway {
  save(tax: Tax): Promise<Tax>;
  update(tax: Tax): Promise<Tax>;
  list(): Promise<Tax[]>;
  findById(id: string): Promise<Tax>;
  findByProductForeignId(productForeignId: string): Promise<Tax>;
}
