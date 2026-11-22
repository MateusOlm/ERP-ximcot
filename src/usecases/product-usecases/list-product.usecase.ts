import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListProductInputDto = {
  companyForeignId: string;
};

export type ListProductOutputDto = {
  products: {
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
  }[];
};

export class ListProductUsecase
  implements Usecase<ListProductInputDto, ListProductOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(
    productGateway: ProductGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListProductUsecase(productGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { companyForeignId }: ListProductInputDto,
    authenticatedUsername?: string,
  ): Promise<ListProductOutputDto> {
    let products: Product[];

    let permission: boolean;
    [products, permission] = await Promise.all([
      this.productGateway.list(companyForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Product.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(products);

    return output;
  }

  private presentOutput(products: Product[]): ListProductOutputDto {
    return {
      products: products.map((product) => {
        return {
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
      }),
    };
  }
}
