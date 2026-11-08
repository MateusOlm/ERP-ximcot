import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentMethodInputDTO = void;

export type ListPaymentMethodOutputDTO = {
  paymentMethods: {
    id: string;
    method: string;
  }[];
};

export class ListPaymentMethodUsecase implements Usecase<
  ListPaymentMethodInputDTO,
  ListPaymentMethodOutputDTO
> {
  private constructor(private readonly paymentMethodGateway: PaymentMethodGateway) {}

  public static create(paymentMethodGateway: PaymentMethodGateway) {
    return new ListPaymentMethodUsecase(paymentMethodGateway);
  }

  public async execute(input: void): Promise<ListPaymentMethodOutputDTO> {
    let paymentMethod: PaymentMethod[];

    paymentMethod = await this.paymentMethodGateway.list();

    const output = this.presentOutput(paymentMethod);

    return output;
  }

  private presentOutput(paymentMethods: PaymentMethod[]): ListPaymentMethodOutputDTO {
    return {
      paymentMethods: paymentMethods.map((paymentMethod) => {
        return {
          id: paymentMethod.id,
          method: paymentMethod.method
          
        };
      }),
    };
  }
}
