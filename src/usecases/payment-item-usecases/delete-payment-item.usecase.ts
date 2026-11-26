import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type DeletePaymentItemInputDTO = {
  id: string;
};

export type DeletePaymentItemOutputDTO = void;

export class DeletePaymentItemUsecase
  implements Usecase<DeletePaymentItemInputDTO, DeletePaymentItemOutputDTO>
{
  private authorizationGateway!: PermissionGateway;

  private constructor(private readonly paymentItemGateway: PaymentItemGateway) {}

  public static create(
    paymentItemGateway: PaymentItemGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new DeletePaymentItemUsecase(paymentItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: DeletePaymentItemInputDTO,
    authenticatedUsername?: string,
  ): Promise<DeletePaymentItemOutputDTO> {
    const permission = await this.authorizationGateway.canAccessModule(
      authenticatedUsername ?? "",
      PaymentItem.moduleName,
      "DELETE",
    );

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const deleted = await this.paymentItemGateway.deletePayment(id);

    if (!deleted) {
      throw new ResourceNotFoundError("Not found a payment item with submitted id");
    }
  }
}
