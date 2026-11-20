import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentInputDTO = {
  branchForeignId: string;
};

export type ListPaymentOutputDTO = {
  payments: {
    id: string;
    bankAccountForeignId: string;
    instant: string;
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

export class ListPaymentUsecase implements Usecase<
  ListPaymentInputDTO,
  ListPaymentOutputDTO
> {
  private constructor(
    private readonly paymentGateway: PaymentGateway,
  ) {}

  public static create(paymentGateway: PaymentGateway) {
    return new ListPaymentUsecase(paymentGateway);
  }

  public async execute({
    branchForeignId,
  }: ListPaymentInputDTO): Promise<ListPaymentOutputDTO> {
    let payment: Payment[];

    payment = await this.paymentGateway.list(branchForeignId);

    const output = this.presentOutput(payment);

    return output;
  }

  private presentOutput(
    payments: Payment[],
  ): ListPaymentOutputDTO {
    return {
      payments: payments.map((payment) => {
        return {
          id: payment.id,
      bankAccountForeignId: payment.bankAccount.id,
          instant: payment.instant,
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
