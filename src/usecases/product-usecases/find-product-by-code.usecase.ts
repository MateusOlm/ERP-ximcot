import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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
  manufactorCode: string | null;
  brand: string | null;
  observation: string | null;
  ncm: string | null;
  isEnable: boolean;

  manufactor: {
    id: string;
    name: string;
    document: string;
    email: string | null;
    telephone: string | null;
  } | null;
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

export class FindProductByCodeUsecase
  implements Usecase<FindProductByCodeInputDTO, FindProductByCodeOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(
    productGateway: ProductGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindProductByCodeUsecase(productGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { code, companyForeignId }: FindProductByCodeInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindProductByCodeOutputDTO> {
    let product: Product;

    let permission: boolean;
    [product, permission] = await Promise.all([
      this.productGateway.findByCode(code, companyForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Product.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
      manufactor: product.manufactor ? {
        id: product.manufactor.id,
        name: product.manufactor.name,
        document: product.manufactor.document,
        email: product.manufactor.email,
        telephone: product.manufactor.telephone,
      } : null,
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

  async executeById(
    { id, companyForeignId }: { id: string; companyForeignId: string },
    authenticatedUsername?: string,
  ): Promise<FindProductByCodeOutputDTO> {
    const [product, permission] = await Promise.all([
      this.productGateway.findById(id, companyForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Product.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }
    if (!product)
      throw new ResourceNotFoundError("Not found a product with submitted id");
    return this.presentOutput(product);
  }
}
