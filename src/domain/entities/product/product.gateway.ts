import { Product } from "@/domain/entities/product/product";

export interface ProductGateway {
    save(product: Product): Promise<Product>;
    update(product: Product): Promise<Product>;
    list(): Promise<Product[]>;
    findById(id: string): Promise<Product>;
    findByCode(code: string): Promise<Product>;
}


