import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePaymentItemInputDTO = {
  id: string;
  paymentForeignId: string;
  paymentMethodForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export type UpdatePaymentItemOutputDTO = {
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

export class UpdatePaymentItemUsecase
  implements Usecase<UpdatePaymentItemInputDTO, UpdatePaymentItemOutputDTO>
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
    const usecase = new UpdatePaymentItemUsecase(
      paymentItemGateway,
      paymentMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      id,
      paymentForeignId,
      paymentMethodForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
    }: UpdatePaymentItemInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdatePaymentItemOutputDTO> {
    const [existPaymentItem, paymentMethod, permission] = await Promise.all([
      this.paymentItemGateway.findById(id),
      await this.paymentMethodGateway.findById(paymentMethodForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentItem.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existPaymentItem || !paymentMethod) {
      throw new ResourceNotFoundError(
        "Not found a payment item with submitted id",
      );
    }

    const updatePaymentItem = PaymentItem.create(
      id,
      paymentForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
      paymentMethod,
    );

    await this.paymentItemGateway.update(updatePaymentItem);

    const output = this.presentOutput(updatePaymentItem);

    return output;
  }

  private presentOutput(paymentItem: PaymentItem): UpdatePaymentItemOutputDTO {
    const output: UpdatePaymentItemOutputDTO = {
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
