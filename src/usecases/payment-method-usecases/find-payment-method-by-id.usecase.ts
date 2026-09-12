import { PaymentMethod } from "@/domain/entities/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/payment-method/payment-method.gateway";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentMethodByIdInputDTO = {
  id: string;
};

export type FindPaymentMethodByIdOutputDTO = {
  id: string;
  method: string;
};

export class FindPaymentMethodByIdUsecase implements Usecase<
  FindPaymentMethodByIdInputDTO,
  FindPaymentMethodByIdOutputDTO
> {
  private constructor(private readonly paymentMethodGateway: PaymentMethodGateway) {}

  public static create(paymentMethodGateway: PaymentMethodGateway) {
    return new FindPaymentMethodByIdUsecase(paymentMethodGateway);
  }

  public async execute({
    id,
  }: FindPaymentMethodByIdInputDTO): Promise<FindPaymentMethodByIdOutputDTO> {
    let paymentMethod: PaymentMethod;

    paymentMethod = await this.paymentMethodGateway.findById(id);

    const output = this.presentOutput(paymentMethod);

    return output;
  }

  private presentOutput(paymentMethod: PaymentMethod): FindPaymentMethodByIdOutputDTO {
    const output: FindPaymentMethodByIdOutputDTO = {
      id: paymentMethod.id,
      method: paymentMethod.method,
    };

    return output;
  }
}
