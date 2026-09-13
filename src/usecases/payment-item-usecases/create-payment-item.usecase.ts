import PaymentItem from "@/domain/entities/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/payment-item/payment-item.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreatePaymentItemInputDTO = {
  orderForeignId: string;
  paymentForeignId: string;
  paymentTypeForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export type CreatePaymentItemOutputDTO = {
  id: string;
  orderForeignId: string;
  paymentForeignId: string;
  paymentTypeForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;
};

export class CreatePaymentItemUsecase implements Usecase<
  CreatePaymentItemInputDTO,
  CreatePaymentItemOutputDTO
> {
  private constructor(private readonly paymentItemGateway: PaymentItemGateway) {}

  public static create(paymentItemGateway: PaymentItemGateway) {
    return new CreatePaymentItemUsecase(paymentItemGateway);
  }

  public async execute({
    orderForeignId,
    paymentForeignId,
    paymentTypeForeignId,
    paymentDate,
    installmentPrice,
    isPaid,
  }: CreatePaymentItemInputDTO): Promise<CreatePaymentItemOutputDTO> {
    const newPaymentItem = PaymentItem.create(
      undefined,
      orderForeignId,
      paymentForeignId,
      paymentTypeForeignId,
      paymentDate,
      installmentPrice,
      isPaid,
    );

    await this.paymentItemGateway.save(newPaymentItem);

    const output = this.presentOutput(newPaymentItem);

    return output;
  }

  private presentOutput(paymentItem: PaymentItem): CreatePaymentItemOutputDTO {
    const output: CreatePaymentItemOutputDTO = {
      id: paymentItem.id,
      orderForeignId: paymentItem.orderForeignId,
      paymentForeignId: paymentItem.paymentForeignId,
      paymentTypeForeignId: paymentItem.paymentTypeForeignId,
      paymentDate: paymentItem.paymentDate,
      installmentPrice: paymentItem.installmentPrice,
      isPaid: paymentItem.isPaid,
    };

    return output;
  }
}
