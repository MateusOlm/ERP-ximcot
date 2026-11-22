import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentMethodInputDTO = void;

export type ListPaymentMethodOutputDTO = {
  paymentMethods: {
    id: string;
    method: string;
  }[];
};

export class ListPaymentMethodUsecase
  implements Usecase<ListPaymentMethodInputDTO, ListPaymentMethodOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly paymentMethodGateway: PaymentMethodGateway,
  ) {}

  public static create(
    paymentMethodGateway: PaymentMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPaymentMethodUsecase(paymentMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    input: void,
    authenticatedUsername?: string,
  ): Promise<ListPaymentMethodOutputDTO> {
    let paymentMethod: PaymentMethod[];

    let permission: boolean;
    [paymentMethod, permission] = await Promise.all([
      this.paymentMethodGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentMethod.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(paymentMethod);

    return output;
  }

  private presentOutput(
    paymentMethods: PaymentMethod[],
  ): ListPaymentMethodOutputDTO {
    return {
      paymentMethods: paymentMethods.map((paymentMethod) => {
        return {
          id: paymentMethod.id,
          method: paymentMethod.method,
        };
      }),
    };
  }
}
