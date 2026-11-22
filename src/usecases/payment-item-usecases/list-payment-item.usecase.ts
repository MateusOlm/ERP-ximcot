import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentItemInputDTO = void;

export type ListPaymentItemOutputDTO = {
  paymentItems: {
    id: string;
    paymentForeignId: string;
    paymentMethod: {
      id: string;
      method: string;
    };
    paymentDate: string;
    installmentPrice: number;
    isPaid: string;
  }[];
};

export class ListPaymentItemUsecase
  implements Usecase<ListPaymentItemInputDTO, ListPaymentItemOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly paymentGateway: PaymentItemGateway) {}

  public static create(
    paymentGateway: PaymentItemGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPaymentItemUsecase(paymentGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    input: void,
    authenticatedUsername?: string,
  ): Promise<ListPaymentItemOutputDTO> {
    let paymentItems: PaymentItem[];

    let permission: boolean;
    [paymentItems, permission] = await Promise.all([
      this.paymentGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PaymentItem.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(paymentItems);

    return output;
  }

  private presentOutput(paymentItems: PaymentItem[]): ListPaymentItemOutputDTO {
    return {
      paymentItems: paymentItems.map((paymentItem) => {
        return {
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
      }),
    };
  }
}
