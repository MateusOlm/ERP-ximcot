import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentInputDTO = void;

export type ListPaymentOutputDTO = {
  payments: {
    id: string;
    instant: string;
    totalValue: number;
    bankAccountForeignId: string;
    orderForeignId: string;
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

  public async execute(input: void): Promise<ListPaymentOutputDTO> {
    let payment: Payment[];

    payment = await this.paymentGateway.list();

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
          instant: payment.instant,
          totalValue: payment.totalValue,
          bankAccountForeignId: payment.bankAccountForeignId,
          orderForeignId: payment.orderForeignId,
        };
      }),
    };
  }
}
