import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentMethodInputDTO = {
  method: string;
};

export type CreatePaymentMethodOutputDTO = {
  id: string;
  method: string;
};

export class CreatePaymentTypeUsecase implements Usecase<
  CreatePaymentMethodInputDTO,
  CreatePaymentMethodOutputDTO
> {
  private constructor(private readonly paymentMethodGateway: PaymentMethodGateway) {}

  public static create(paymentMethodGateway: PaymentMethodGateway) {
    return new CreatePaymentTypeUsecase(paymentMethodGateway);
  }

  public async execute({
    method
  }: CreatePaymentMethodInputDTO): Promise<CreatePaymentMethodOutputDTO> {
    const newPaymentMethod = PaymentMethod.create(
      undefined,
      method,
    );

    await this.paymentMethodGateway.save(newPaymentMethod);

    const output = this.presentOutput(newPaymentMethod);

    return output;
  }

  private presentOutput(paymentMethod: PaymentMethod): CreatePaymentMethodOutputDTO {
    const output: CreatePaymentMethodOutputDTO = {
      id: paymentMethod.id,
      method: paymentMethod.method
    };

    return output;
  }
}
