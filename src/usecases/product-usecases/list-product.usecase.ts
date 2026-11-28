import { validateListQuery } from "@/domain/list-query";
import { ProductListFilters } from "@/domain/entities/product-module/product/product.gateway";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListProductInputDto = ProductListFilters & {
  companyForeignId: string;
};

export type ListProductOutputDto = {
  products: {
    id: string;
    code: string;
    description: string;
    manufactorCode: string | null;
    isEnable: boolean;

    manufactor: {
      id: string;
      name: string;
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
    { companyForeignId, ...filters }: ListProductInputDto,
    authenticatedUsername?: string,
  ): Promise<ListProductOutputDto> {
    validateListQuery(filters);
    let products: Product[];

    let permission: boolean;
    [products, permission] = await Promise.all([
      this.productGateway.list(companyForeignId, filters),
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
      products: products.map((product) => ({
        id: product.id,
        code: product.code,
        description: product.description,
        manufactorCode: product.manufactorCode,
        isEnable: product.isEnable,
        manufactor: product.manufactor ? {
          id: product.manufactor.id,
          name: product.manufactor.name,
        } : null,
        productType: {
          id: product.productType.id,
          type: product.productType.type,
          isSalable: product.productType.isSalable,
        },
      })),
    };
  }
}
