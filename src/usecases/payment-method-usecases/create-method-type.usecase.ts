import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentMethodInputDTO = {
  method: string;
};

export type CreatePaymentMethodOutputDTO = {
  id: string;
  method: string;
};

export class CreatePaymentTypeUsecase
  implements Usecase<CreatePaymentMethodInputDTO, CreatePaymentMethodOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly paymentMethodGateway: PaymentMethodGateway,
  ) {}

  public static create(
    paymentMethodGateway: PaymentMethodGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreatePaymentTypeUsecase(paymentMethodGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { method }: CreatePaymentMethodInputDTO,
    authenticatedUsername?: string,
  ): Promise<CreatePaymentMethodOutputDTO> {
    const newPaymentMethod = PaymentMethod.create(undefined, method);

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentMethod.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    await this.paymentMethodGateway.save(newPaymentMethod);

    const output = this.presentOutput(newPaymentMethod);

    return output;
  }

  private presentOutput(
    paymentMethod: PaymentMethod,
  ): CreatePaymentMethodOutputDTO {
    const output: CreatePaymentMethodOutputDTO = {
      id: paymentMethod.id,
      method: paymentMethod.method,
    };

    return output;
  }
}
