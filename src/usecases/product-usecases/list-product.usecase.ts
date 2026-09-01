import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListProductInputDto = void;

export type ListProductOutputDto = {
  products: {
    code: string;
    quantity: number;
    description: string;
    manufactorCode: string;
    manufactor: string;
    brand: string | null;
    observation: string | null;
    taxForeignId: string;
    taxConfiguration: string;
    depositForeignId: string | null;
    ncm: string;
    cest: string | null;
    productOrigin: string;
  }[];
};

export class ListProductUsecase implements Usecase<
  ListProductInputDto,
  ListProductOutputDto
> {
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(productGateway: ProductGateway) {
    return new ListProductUsecase(productGateway);
  }

  public async execute(input: void): Promise<ListProductOutputDto> {
    let products: Product[];

    products = await this.productGateway.list();

    const output = this.presentOutput(products);

    return output;
  }

  private presentOutput(products: Product[]): ListProductOutputDto {
    return {
      products: products.map((product) => {
        return {
          code: product.code,
          quantity: product.quantity,
          description: product.description,
          manufactorCode: product.manufactorCode,
          manufactor: product.manufactor,
          brand: product.brand,
          observation: product.observation,
          taxForeignId: product.taxForeignId,
          taxConfiguration: product.taxConfiguration,
          depositForeignId: product.depositForeignId,
          ncm: product.ncm,
          cest: product.cest,
          productOrigin: product.productOrigin,
        };
      }),
    };
  }
}
