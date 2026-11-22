import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListProductTypeInputDTO = void;

export type ListProductTypeOutputDTO = {
  productTypes: {
    id: string;
    type: string;
    isSalable: boolean;
  }[];
};

export class ListProductTypeUsecase
  implements Usecase<ListProductTypeInputDTO, ListProductTypeOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(
    productTypeGateway: ProductTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListProductTypeUsecase(productTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    input: void,
    authenticatedUsername?: string,
  ): Promise<ListProductTypeOutputDTO> {
    let paymentTypes: ProductType[];

    let permission: boolean;
    [paymentTypes, permission] = await Promise.all([
      this.productTypeGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        ProductType.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(paymentTypes);

    return output;
  }

  private presentOutput(productTypes: ProductType[]): ListProductTypeOutputDTO {
    return {
      productTypes: productTypes.map((productType) => {
        return {
          id: productType.id,
          type: productType.type,
          isSalable: productType.isSalable,
        };
      }),
    };
  }
}
