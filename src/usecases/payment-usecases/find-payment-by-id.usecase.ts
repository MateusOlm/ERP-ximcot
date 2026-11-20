import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentByIdInputDTO = { id: string };

export type FindPaymentByIdOutputDTO = {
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
};

export class FindPaymentByIdUsecase implements Usecase<
  FindPaymentByIdInputDTO,
  FindPaymentByIdOutputDTO
> {
  private constructor(private readonly paymentGateway: PaymentGateway) {}

  public static create(paymentGateway: PaymentGateway) {
    return new FindPaymentByIdUsecase(paymentGateway);
  }

  public async execute({ id }: FindPaymentByIdInputDTO): Promise<FindPaymentByIdOutputDTO> {
    const payment = await this.paymentGateway.findById(id);

    if (!payment) {
      throw new ResourceNotFoundError("Not found a payment with submitted id");
    }

    return this.presentOutput(payment);
  }

  private presentOutput(payment: Payment): FindPaymentByIdOutputDTO {
    return {
      id: payment.id,
      bankAccountForeignId: payment.bankAccount.id,
      instant: payment.instant,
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
