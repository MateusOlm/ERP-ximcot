import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentByIdInputDTO = {
  id: string;
};

export type FindPaymentByIdOutputDTO = {
  id: string;
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
};

export class FindPaymentByIdUsecase implements Usecase<
  FindPaymentByIdInputDTO,
  FindPaymentByIdOutputDTO
> {
  private constructor(private readonly paymentGateway: PaymentGateway) {}

  public static create(paymentGateway: PaymentGateway) {
    return new FindPaymentByIdUsecase(paymentGateway);
  }

  public async execute({
    id,
  }: FindPaymentByIdInputDTO): Promise<FindPaymentByIdOutputDTO> {
    let payment: Payment;

    payment = await this.paymentGateway.findById(id);

    const output = this.presentOutput(payment);

    return output;
  }

  private presentOutput(payment: Payment): FindPaymentByIdOutputDTO {
    const output: FindPaymentByIdOutputDTO = {
      id: payment.id,
      instant: payment.instant,
      totalValue: payment.totalValue,
      bankAccountForeignId: payment.bankAccountForeignId,
    };

    return output;
  }
}
