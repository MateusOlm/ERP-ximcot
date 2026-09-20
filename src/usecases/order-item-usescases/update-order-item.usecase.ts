import { OrderItem } from "@/domain/entities/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-item/order-item.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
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

    const existOrderItem = await this.orderItemGateway.findByProductFkAndOrderFK(productForeignId, orderForeignId);

    if (!existOrderItem) {
      throw new ResourceNotFoundError("Not found a order item with submitted id");
    }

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
