import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateProductTypeInputDto = {
  id: string;
  type: string;
  isSalable: boolean;
};

export type UpdateProductTypeOutputDto = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class UpdateProductTypeUsecase
  implements Usecase<UpdateProductTypeInputDto, UpdateProductTypeOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(
    productTypeGateway: ProductTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateProductTypeUsecase(productTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, type, isSalable }: UpdateProductTypeInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateProductTypeOutputDto> {
    const [existProductType, permission] = await Promise.all([
      this.productTypeGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        ProductType.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existProductType) {
      throw new ResourceNotFoundError(
        "Not found a product type with submitted id",
      );
    }

    const updatedProductType = ProductType.create(id, type, isSalable);

    await this.productTypeGateway.update(updatedProductType);

    const output = this.presentOutput(updatedProductType);

    return output;
  }

  private presentOutput(productType: ProductType): UpdateProductTypeOutputDto {
    const output: UpdateProductTypeOutputDto = {
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable,
    };

    return output;
  }
}
