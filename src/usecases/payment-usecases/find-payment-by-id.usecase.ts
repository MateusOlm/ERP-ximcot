import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentByIdInputDTO = { id: string };

export type FindPaymentByIdOutputDTO = {
  id: string;
  bankAccountForeignId: string;
  totalValue: number;
  cashierSessionForeignId: string | null;
  invoiceForeignId: string;
  paymentItems: {
    id: string;
    paymentMethodForeignId: string;
    paymentDate: string;
    installmentPrice: number;
    isPaid: string;
  }[];
};

export class FindPaymentByIdUsecase
  implements Usecase<FindPaymentByIdInputDTO, FindPaymentByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly paymentGateway: PaymentGateway) {}

  public static create(
    paymentGateway: PaymentGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindPaymentByIdUsecase(paymentGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindPaymentByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindPaymentByIdOutputDTO> {
    const [payment, permission] = await Promise.all([
      this.paymentGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Payment.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!payment) {
      throw new ResourceNotFoundError("Not found a payment with submitted id");
    }

    return this.presentOutput(payment);
  }

  private presentOutput(payment: Payment): FindPaymentByIdOutputDTO {
    return {
      id: payment.id,
      bankAccountForeignId: payment.bankAccount.id,
      totalValue: payment.totalValue,
      cashierSessionForeignId: payment.cashierSessionForeignId,
      invoiceForeignId: payment.invoiceForeignId,
      paymentItems: payment.paymentItems.map((paymentItem) => ({
        id: paymentItem.id,
        paymentMethodForeignId: paymentItem.paymentMethod.id,
        paymentDate: paymentItem.paymentDate,
        installmentPrice: paymentItem.installmentPrice,
        isPaid: paymentItem.isPaid,
      })),
    };
  }
}
