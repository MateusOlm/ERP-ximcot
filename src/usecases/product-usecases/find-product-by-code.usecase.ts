import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindProductByCodeInputDTO = {
  code: string;
};

export type FindProductByCodeOutputDTO = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string;
  brand: string | null;
  observation: string | null;
  ncm: string;
  isEnable: boolean;

  manufactor: {
    id: string;
    name: string;
    document: string;
    email: string | null;
    telephone: string | null;
  };
  tax: {
    id: string;
    aliquotaIcms: number;
    aliquotaIpi: number;
    productOrigin: string;
    taxConfiguration: string;
  };
  productType: {
    id: string;
    type: string;
    isSalable: boolean;
  };
};

export class FindProductByCodeUsecase implements Usecase<
  FindProductByCodeInputDTO,
  FindProductByCodeOutputDTO
> {
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(productGateway: ProductGateway) {
    return new FindProductByCodeUsecase(productGateway);
  }

  public async execute({
    code,
  }: FindProductByCodeInputDTO): Promise<FindProductByCodeOutputDTO> {
    let product: Product;

    product = await this.productGateway.findByCode(code);

    if (!product) {
      throw new ResourceNotFoundError(
        "Not found a product with submitted code",
      );
    }

    const output = this.presentOutput(product);

    return output;
  }

  private presentOutput(product: Product): FindProductByCodeOutputDTO {
    const output: FindProductByCodeOutputDTO = {
          id: product.id,
          code: product.code,
          description: product.description,
          manufactorCode: product.manufactorCode,
          brand: product.brand,
          observation: product.observation,
          ncm: product.ncm,
          isEnable: product.isEnable,
          manufactor: {
            id: product.manufactor.id,
            name: product.manufactor.name,
            document: product.manufactor.document,
            email: product.manufactor.email,
            telephone: product.manufactor.telephone,
          },
          tax: {
            id: product.tax.id,
            aliquotaIcms: product.tax.aliquotaIcms,
            aliquotaIpi: product.tax.aliquotaIpi,
            productOrigin: product.tax.productOrigin,
            taxConfiguration: product.tax.taxConfiguration,
          },
          productType: {
            id: product.productType.id,
            type: product.productType.type,
            isSalable: product.productType.isSalable,
          },
        };

    return output;
  }
}
