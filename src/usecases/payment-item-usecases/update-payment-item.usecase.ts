import PaymentItem from "@/domain/entities/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/payment-item/payment-item.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePaymentItemInputDTO = {
  id: string;
  paymentForeignId: string;
  paymentTypeForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export type UpdatePaymentItemOutputDTO = {
  id: string;
  paymentForeignId: string;
  paymentTypeForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export class CreatePaymentItemUsecase implements Usecase<
  UpdatePaymentItemInputDTO,
  UpdatePaymentItemOutputDTO
> {
  private constructor(private readonly paymentItemGateway: PaymentItemGateway) {}

  public static create(paymentItemGateway: PaymentItemGateway) {
    return new CreatePaymentItemUsecase(paymentItemGateway);
  }

  public async execute({
    id,
    paymentForeignId,
    paymentTypeForeignId,
    paymentDate,
    installmentPrice,
    isPaid,
  }: UpdatePaymentItemInputDTO): Promise<UpdatePaymentItemOutputDTO> {

    const existPaymentItem = await this.paymentItemGateway.findById(id);

    if (!existPaymentItem) {
      throw new ResourceNotFoundError("Not found a payment item with submitted id");
    }

    const updatePaymentItem = PaymentItem.create(
      id,
      paymentForeignId,
      paymentTypeForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
    );

    await this.paymentItemGateway.update(updatePaymentItem);

    const output = this.presentOutput(updatePaymentItem);

    return output;
  }

  private presentOutput(paymentItem: PaymentItem): UpdatePaymentItemOutputDTO {
    const output: UpdatePaymentItemOutputDTO = {
      id: paymentItem.id,
      paymentForeignId: paymentItem.paymentForeignId,
      paymentTypeForeignId: paymentItem.paymentTypeForeignId,
      paymentDate: paymentItem.paymentDate,
      installmentPrice: paymentItem.installmentPrice,
      isPaid: paymentItem.isPaid,
    };

    return output;
  }
}
