import { validateListQuery } from "@/domain/list-query";
import { PaymentListFilters } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentInputDTO = PaymentListFilters & {
  branchForeignId: string;
};

export type ListPaymentOutputDTO = {
  payments: {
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
  }[];
};

export class ListPaymentUsecase
  implements Usecase<ListPaymentInputDTO, ListPaymentOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly paymentGateway: PaymentGateway) {}

  public static create(
    paymentGateway: PaymentGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPaymentUsecase(paymentGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { branchForeignId, ...filters }: ListPaymentInputDTO,
    authenticatedUsername?: string,
  ): Promise<ListPaymentOutputDTO> {
    validateListQuery(filters);
    let payment: Payment[];

    let permission: boolean;
    [payment, permission] = await Promise.all([
      this.paymentGateway.list(branchForeignId, filters),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Payment.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(payment);

    return output;
  }

  private presentOutput(payments: Payment[]): ListPaymentOutputDTO {
    return {
      payments: payments.map((payment) => {
        return {
          id: payment.id,
          bankAccountForeignId: payment.bankAccount.id,
          totalValue: payment.totalValue,
          cashierSessionForeignId: payment.cashierSessionForeignId,
          invoiceForeignId: payment.invoiceForeignId,
          paymentItems: payment.paymentItems.map((paymentItem) => {
            return {
              id: paymentItem.id,
              paymentMethodForeignId: paymentItem.paymentMethod.id,
              paymentDate: paymentItem.paymentDate,
              installmentPrice: paymentItem.installmentPrice,
              isPaid: paymentItem.isPaid,
            };
          }),
        };
      }),
    };
  }
}
