import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePaymentMethodInputDTO = {
  id: string;
  method: string;
};

export type UpdatePaymentMethodOutputDTO = {
  id: string;
  method: string;
};

export class CreatePaymentMethodUsecase implements Usecase<
  UpdatePaymentMethodInputDTO,
  UpdatePaymentMethodOutputDTO
> {
  private constructor(private readonly paymentMethodGateway: PaymentMethodGateway) {}

  public static create(paymentMethodGateway: PaymentMethodGateway) {
    return new CreatePaymentMethodUsecase(paymentMethodGateway);
  }

  public async execute({
    id,
    method
  }: UpdatePaymentMethodInputDTO): Promise<UpdatePaymentMethodOutputDTO> {

    const existPaymentMethod = await this.paymentMethodGateway.findById(id);

    if (!existPaymentMethod) {
      throw new ResourceNotFoundError("Not found a payment method with submitted id");
    }

    const updatePaymentMethod = PaymentMethod.create(
      id,
      method,
    );

    await this.paymentMethodGateway.update(updatePaymentMethod);

    const output = this.presentOutput(updatePaymentMethod);

    return output;
  }

  private presentOutput(paymentMethod: PaymentMethod): UpdatePaymentMethodOutputDTO {
    const output: UpdatePaymentMethodOutputDTO = {
      id: paymentMethod.id,
      method: paymentMethod.method
    };

    return output;
  }
}
