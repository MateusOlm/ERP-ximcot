import { OrderItem } from "@/domain/entities/orderItem/orderItem";
import { OrderItemsGateway } from "@/domain/entities/orderItem/orderItem.gateway";
import { Usecase } from "@/usecases/usecases";

export type UpdateOrderItemInputDTO = {
  productForeignId: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
};

export type UpdateOrderItemOutputDTO = {
  productForeignId: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
};

export class UpdateOrderItemUsecase implements Usecase<
  UpdateOrderItemInputDTO,
  UpdateOrderItemOutputDTO
> {
  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(orderItemGateway: OrderItemsGateway) {
    return new UpdateOrderItemUsecase(orderItemGateway);
  }

  public async execute({
    productForeignId,
    orderForeignId,
    sellingPrice,
    discount,
    quantity,
  }: UpdateOrderItemInputDTO): Promise<UpdateOrderItemOutputDTO> {
    const updatedOrderItem = OrderItem.create(
      productForeignId,
      orderForeignId,
      sellingPrice,
      discount,
      quantity,
    );

    await this.orderItemGateway.update(updatedOrderItem);

    const output = this.presentOutput(updatedOrderItem);

    return output;
  }

  private presentOutput(orderItem: OrderItem): UpdateOrderItemOutputDTO {
    const output: UpdateOrderItemOutputDTO = {
      productForeignId: orderItem.productForeignId,
      orderForeignId: orderItem.orderForeignId,
      sellingPrice: orderItem.sellingPrice,
      discount: orderItem.discount,
      quantity: orderItem.quantity,
    };

    return output;
  }
}
