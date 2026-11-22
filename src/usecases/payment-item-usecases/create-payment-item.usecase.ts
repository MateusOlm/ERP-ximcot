import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentItemInputDTO = {
  paymentForeignId: string;
  paymentMethodForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export type CreatePaymentItemOutputDTO = {
  id: string;
  paymentForeignId: string;
  paymentMethod: {
    id: string;
    method: string;
  };
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export class CreatePaymentItemUsecase
  implements Usecase<CreatePaymentItemInputDTO, CreatePaymentItemOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly paymentItemGateway: PaymentItemGateway,
    private readonly paymentMethodGateway: PaymentMethodGateway,
  ) {}

  public static create(
    paymentItemGateway: PaymentItemGateway,
    paymentMethodGateway: PaymentMethodGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreatePaymentItemUsecase(
      paymentItemGateway,
      paymentMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      paymentForeignId,
      paymentMethodForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
    }: CreatePaymentItemInputDTO,
    authenticatedUsername?: string,
  ): Promise<CreatePaymentItemOutputDTO> {
    const [paymentMethod, permission] = await Promise.all([
      this.paymentMethodGateway.findById(paymentMethodForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentItem.moduleName,
        "POST",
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

    const newPaymentItem = PaymentItem.create(
      undefined,
      paymentForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
      paymentMethod,
    );

    await this.paymentItemGateway.save(newPaymentItem);

    const output = this.presentOutput(newPaymentItem);

    return output;
  }

  private presentOutput(paymentItem: PaymentItem): CreatePaymentItemOutputDTO {
    const output: CreatePaymentItemOutputDTO = {
      id: paymentItem.id,
      paymentForeignId: paymentItem.paymentForeignId,
      paymentMethod: {
        id: paymentItem.paymentMethod.id,
        method: paymentItem.paymentMethod.method,
      },
      paymentDate: paymentItem.paymentDate,
      installmentPrice: paymentItem.installmentPrice,
      isPaid: paymentItem.isPaid,
    };

    return output;
  }
}
