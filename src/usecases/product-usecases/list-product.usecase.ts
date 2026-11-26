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
    isEnable: boolean;

    manufactor: {
      id: string;
      name: string;
    };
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
      products: products.map((product) => ({
        id: product.id,
        code: product.code,
        description: product.description,
        manufactorCode: product.manufactorCode,
        isEnable: product.isEnable,
        manufactor: {
          id: product.manufactor.id,
          name: product.manufactor.name,
        },
        productType: {
          id: product.productType.id,
          type: product.productType.type,
          isSalable: product.productType.isSalable,
        },
      })),
    };
  }
}
