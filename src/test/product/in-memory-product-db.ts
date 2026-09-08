import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";

export class InMemoryProductDb implements ProductGateway {

    private constructor(private props: Product[]) {}
    
    public static create(
        startProductDb: Product[] = []
    ) {
        return new InMemoryProductDb(startProductDb);
    }

    async save(product: Product): Promise<Product> {
        await Promise.resolve(() => {
            this.props.push(product);
        });

        return product;
    }

    async update(product: Product): Promise<Product> {
        await Promise.resolve(() => {
            this.props.filter((currentProduct, index) => {
                if(currentProduct.code == product.code) {
                    this.props[index] = product;
                }
            })
        })
        return product;
    }

    async list(): Promise<Product[]> {
        return await Promise.resolve(
             this.props
        );
    }

    findByCode(code: string): Promise<Product> {
        throw new Error("Method not implemented.");
    }

    disable(code: string): Promise<void> {
        throw new Error("Method not implemented.");
    }

    enable(code: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    
}