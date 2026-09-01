import { Product } from "@/domain/entities/product/product";


export interface ProductGateway {
    save(product: Product): Promise<Product>;
    update(product: Product): Promise<Product>;
    list(): Promise<Product[]>;
    listByCode(code: string): Promise<Product>;
    disable(code: string): Promise<void>;
    enable(code: string): Promise<void>;
}