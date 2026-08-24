import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/gateways/product.gateway";

export class InMemoryProductDb implements ProductGateway {

    private constructor(props: Product[]) {}

    public static create(
        startProductDb: Product[] = []
    ) {
        return new InMemoryProductDb(startProductDb);
    }

    private get props(): Product[] {
        return this.props;
    }

    async save(product: Product): Promise<Product> {
        await Promise.resolve(() => {
            this.props.push(product);
        });

        return product;
    }
    update(code: string): Promise<Product> {
        throw new Error("Method not implemented.");
    }
    list(): Promise<Product[]> {
        throw new Error("Method not implemented.");
    }
    listByCode(code: string): Promise<Product> {
        throw new Error("Method not implemented.");
    }
    disable(code: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    enable(code: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    
}