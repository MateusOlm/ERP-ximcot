import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateProductTypeInputDto = {
  type: string;
  isSalable: boolean;
};

export type CreateProductTypeOutputDto = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class CreateProductTypeUsecase
  implements Usecase<CreateProductTypeInputDto, CreateProductTypeOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(
    productTypeGateway: ProductTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateProductTypeUsecase(productTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { type, isSalable }: CreateProductTypeInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateProductTypeOutputDto> {
    const newProductType = ProductType.create(undefined, type, isSalable);

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        ProductType.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    await this.productTypeGateway.save(newProductType);

    const output = this.presentOutput(newProductType);

    return output;
  }

  private presentOutput(productType: ProductType): CreateProductTypeOutputDto {
    const output: CreateProductTypeOutputDto = {
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable,
    };

    return output;
  }
}
