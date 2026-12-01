import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindLastProductCodeInputDTO = {
  companyForeignId: string;
};

export type FindLastProductCodeOutputDTO = {
  lastProductCode: string;
};

export class FindLastProductCodeUsecase implements Usecase<
  FindLastProductCodeInputDTO,
  FindLastProductCodeOutputDTO
> {
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(
    productGateway: ProductGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindLastProductCodeUsecase(productGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { companyForeignId }: FindLastProductCodeInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindLastProductCodeOutputDTO> {
    let lastProductCode: string;

    let permission: boolean;
    [lastProductCode, permission] = await Promise.all([
      this.productGateway.findLastProductCode(companyForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Product.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!lastProductCode) {
      throw new ResourceNotFoundError("Not found a product code");
    }

    return {
      lastProductCode,
    };
  }
}
