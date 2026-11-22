import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentMethodByIdInputDTO = {
  id: string;
};

export type FindPaymentMethodByIdOutputDTO = {
  id: string;
  method: string;
};

export class FindPaymentMethodByIdUsecase
  implements
    Usecase<FindPaymentMethodByIdInputDTO, FindPaymentMethodByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly paymentMethodGateway: PaymentMethodGateway,
  ) {}

  public static create(
    paymentMethodGateway: PaymentMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindPaymentMethodByIdUsecase(paymentMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindPaymentMethodByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindPaymentMethodByIdOutputDTO> {
    let paymentMethod: PaymentMethod;

    let permission: boolean;
    [paymentMethod, permission] = await Promise.all([
      this.paymentMethodGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentMethod.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!paymentMethod) {
      throw new ResourceNotFoundError(
        "Not found a payment method with submitted id",
      );
    }

    const output = this.presentOutput(paymentMethod);

    return output;
  }

  private presentOutput(
    paymentMethod: PaymentMethod,
  ): FindPaymentMethodByIdOutputDTO {
    const output: FindPaymentMethodByIdOutputDTO = {
      id: paymentMethod.id,
      method: paymentMethod.method,
    };

    return output;
  }
}
