import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPaymentItemInputDTO = void;

export type ListPaymentItemOutputDTO = {
  paymentItems: {
    id: string;
    paymentForeignId: string;
    paymentMethod: {
      id: string;
      method: string;
    };
    paymentDate: string;
    installmentPrice: number;
    isPaid: string;
  }[];
};

export class ListPaymentItemUsecase implements Usecase<
  ListPaymentItemInputDTO,
  ListPaymentItemOutputDTO
> {
  private constructor(private readonly paymentGateway: PaymentItemGateway) {}

  public static create(paymentGateway: PaymentItemGateway) {
    return new ListPaymentItemUsecase(paymentGateway);
  }

  public async execute(input: void): Promise<ListPaymentItemOutputDTO> {
    let paymentItems: PaymentItem[];

    paymentItems = await this.paymentGateway.list();

    const output = this.presentOutput(paymentItems);

    return output;
  }

  private presentOutput(paymentItems: PaymentItem[]): ListPaymentItemOutputDTO {
    return {
      paymentItems: paymentItems.map((paymentItem) => {
        return {
          id: paymentItem.id,
          paymentForeignId: paymentItem.paymentForeignId,
          paymentMethod: {
            id: paymentItem.paymentMethod.id,
            method: paymentItem.paymentMethod.method,
          },
          paymentDate: paymentItem.paymentDate,
          installmentPrice: paymentItem.installmentPrice,
          isPaid: paymentItem.isPaid,
        };
      }),
    };
  }
}
