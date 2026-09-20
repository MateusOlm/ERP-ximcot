import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentByIdInputDTO = {
  id: string;
};

export type FindPaymentByIdOutputDTO = {
  id: string;
  instant: string;
  totalValue: number;
  bankAccountForeignId: string;
  orderForeignId: string;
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

    if (!payment) {
      throw new ResourceNotFoundError("Not found a payment with submitted id");
    }

    const output = this.presentOutput(payment);

    return output;
  }

  private presentOutput(payment: Payment): FindPaymentByIdOutputDTO {
    const output: FindPaymentByIdOutputDTO = {
      id: payment.id,
      instant: payment.instant,
      totalValue: payment.totalValue,
      bankAccountForeignId: payment.bankAccountForeignId,
      orderForeignId: payment.orderForeignId,
    };

    return output;
  }
}
