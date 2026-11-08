import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPaymentItemByIdInputDTO = {
  id: string;
};

export type FindPaymentItemByIdOutputDTO = {
  id: string;
  paymentForeignId: string;
  paymentMethod: {
    id: string;
    method: string;
  };
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export class FindPaymentItemByIdUsecase implements Usecase<
  FindPaymentItemByIdInputDTO,
  FindPaymentItemByIdOutputDTO
> {
  private constructor(
    private readonly paymentItemGateway: PaymentItemGateway,
  ) {}

  public static create(paymentItemGateway: PaymentItemGateway) {
    return new FindPaymentItemByIdUsecase(paymentItemGateway);
  }

  public async execute({
    id,
  }: FindPaymentItemByIdInputDTO): Promise<FindPaymentItemByIdOutputDTO> {
    let paymentItem: PaymentItem;

    paymentItem = await this.paymentItemGateway.findById(id);

    if (!paymentItem) {
      throw new ResourceNotFoundError(
        "Not found a payment item with submitted id",
      );
    }

    const output = this.presentOutput(paymentItem);

    return output;
  }

  private presentOutput(
    paymentItem: PaymentItem,
  ): FindPaymentItemByIdOutputDTO {
    const output: FindPaymentItemByIdOutputDTO = {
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

    return output;
  }
}
