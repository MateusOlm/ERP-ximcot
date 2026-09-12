import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";
import { Usecase } from "@/usecases/usecases";

export type UpdatePaymentInputDTO = {
  instant: string;
  totalValue: number;
};

export type UpdatePaymentOutputDTO = {
  id: string;
  instant: string;
  totalValue: number;
};

export class CreatePaymentUsecase implements Usecase<
  UpdatePaymentInputDTO,
  UpdatePaymentOutputDTO
> {
  private constructor(private readonly paymentGateway: PaymentGateway) {}

  public static create(paymentGateway: PaymentGateway) {
    return new CreatePaymentUsecase(paymentGateway);
  }

  public async execute({
    instant,
    totalValue
  }: UpdatePaymentInputDTO): Promise<UpdatePaymentOutputDTO> {
    const updatePayment = Payment.create(
      undefined,
      instant,
      totalValue
    );

    await this.paymentGateway.update(updatePayment);

    const output = this.presentOutput(updatePayment);

    return output;
  }

  private presentOutput(payment: Payment): UpdatePaymentOutputDTO {
    const output: UpdatePaymentOutputDTO = {
      id: payment.id,
      instant: payment.instant,
      totalValue: payment.totalValue
    };

    return output;
  }
}
