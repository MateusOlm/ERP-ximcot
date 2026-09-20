import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentInputDTO = {
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
  orderForeignId: string;
};

export type CreatePaymentOutputDTO = {
  id: string;
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
  orderForeignId: string;
};

export class CreatePaymentUsecase implements Usecase<
  CreatePaymentInputDTO,
  CreatePaymentOutputDTO
> {
  private constructor(private readonly paymentGateway: PaymentGateway) {}

  public static create(paymentGateway: PaymentGateway) {
    return new CreatePaymentUsecase(paymentGateway);
  }

  public async execute({
    instant,
    totalValue,
    bankAccountForeignId,
    orderForeignId
  }: CreatePaymentInputDTO): Promise<CreatePaymentOutputDTO> {
    const newPayment = Payment.create(
      undefined,
      instant,
      totalValue,
      bankAccountForeignId,
      orderForeignId
    );

    await this.paymentGateway.save(newPayment);

    const output = this.presentOutput(newPayment);

    return output;
  }

  private presentOutput(payment: Payment): CreatePaymentOutputDTO {
    const output: CreatePaymentOutputDTO = {
      id: payment.id,
      instant: payment.instant,
      totalValue: payment.totalValue,
      bankAccountForeignId: payment.bankAccountForeignId,
      orderForeignId: payment.orderForeignId,
    };

    return output;
  }
}
