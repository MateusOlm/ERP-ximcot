import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentItemByIdInputDTO = {
  id: string;
};

export type FindPaymentItemByIdOutputDTO = {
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

export class FindPaymentItemByIdUsecase
  implements Usecase<FindPaymentItemByIdInputDTO, FindPaymentItemByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly paymentItemGateway: PaymentItemGateway,
  ) {}

  public static create(
    paymentItemGateway: PaymentItemGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindPaymentItemByIdUsecase(paymentItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindPaymentItemByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindPaymentItemByIdOutputDTO> {
    let paymentItem: PaymentItem;

    let permission: boolean;
    [paymentItem, permission] = await Promise.all([
      this.paymentItemGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentItem.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!paymentItem) {
      throw new ResourceNotFoundError(
        "Not found a payment item with submitted id",
      );
    }

    const output = this.presentOutput(paymentItem);

    return output;
  }

  private presentOutput(
    paymentItem: PaymentItem,
  ): FindPaymentItemByIdOutputDTO {
    const output: FindPaymentItemByIdOutputDTO = {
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
