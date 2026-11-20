import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindProductByCodeInputDTO = {
  code: string;
  companyForeignId: string;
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
  } | null;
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
    companyForeignId,
  }: FindProductByCodeInputDTO): Promise<FindProductByCodeOutputDTO> {
    let product: Product;

    product = await this.productGateway.findByCode(code, companyForeignId);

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
      tax: product.optionalTax
        ? {
            id: product.optionalTax.id,
            aliquotaIcms: product.optionalTax.aliquotaIcms,
            aliquotaIpi: product.optionalTax.aliquotaIpi,
            productOrigin: product.optionalTax.productOrigin,
            taxConfiguration: product.optionalTax.taxConfiguration,
          }
        : null,
      productType: {
        id: product.productType.id,
        type: product.productType.type,
        isSalable: product.productType.isSalable,
      },
    };

    return output;
  }

  async executeById({ id, companyForeignId }: { id: string; companyForeignId: string }): Promise<FindProductByCodeOutputDTO> {
    const product = await this.productGateway.findById(id, companyForeignId);
    if (!product) throw new ResourceNotFoundError("Not found a product with submitted id");
    return this.presentOutput(product);
  }
}
