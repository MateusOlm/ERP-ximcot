import { ProductType } from "./product-type";

export interface ProductTypeGateway {
    save(productType: ProductType): Promise<ProductType>;
    update(productType: ProductType): Promise<ProductType>;
    list(): Promise<ProductType[]>;
    findById(id: string): Promise<ProductType>;
}
