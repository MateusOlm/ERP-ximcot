import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindProductTypeByIdInputDTO = {
  id: string;
};

export type FindProductTypeByIdOutputDTO = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class FindProductTypeByIdUsecase
  implements Usecase<FindProductTypeByIdInputDTO, FindProductTypeByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(
    productTypeGateway: ProductTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindProductTypeByIdUsecase(productTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindProductTypeByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindProductTypeByIdOutputDTO> {
    let productType: ProductType;

    let permission: boolean;
    [productType, permission] = await Promise.all([
      this.productTypeGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        ProductType.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!productType) {
      throw new ResourceNotFoundError(
        "Not found a product type with submitted id",
      );
    }

    const output = this.presentOutput(productType);

    return output;
  }

  private presentOutput(
    productType: ProductType,
  ): FindProductTypeByIdOutputDTO {
    const output: FindProductTypeByIdOutputDTO = {
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable,
    };

    return output;
  }
}
