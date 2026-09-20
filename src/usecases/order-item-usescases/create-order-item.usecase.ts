import { OrderItem } from "@/domain/entities/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-item/order-item.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateOrderItemInputDTO = {
  productForeignId: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
};

export type CreateOrderItemOutputDTO = {
  productForeignId: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
};

export class CreateOrderItemUsecase implements Usecase<
  CreateOrderItemInputDTO,
  CreateOrderItemOutputDTO
> {
  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(orderItemGateway: OrderItemsGateway) {
    return new CreateOrderItemUsecase(orderItemGateway);
  }

  public async execute({
    productForeignId,
    orderForeignId,
    sellingPrice,
    discount,
    quantity,
  }: CreateOrderItemInputDTO): Promise<CreateOrderItemOutputDTO> {
    const newOrderItem = OrderItem.create(
      productForeignId,
      orderForeignId,
      sellingPrice,
      discount,
      quantity,
    );

    await this.orderItemGateway.save(newOrderItem);

    const output = this.presentOutput(newOrderItem);

    return output;
  }

  private presentOutput(orderItem: OrderItem): CreateOrderItemOutputDTO {
    const output: CreateOrderItemOutputDTO = {
      productForeignId: orderItem.productForeignId,
      orderForeignId: orderItem.orderForeignId,
      sellingPrice: orderItem.sellingPrice,
      discount: orderItem.discount,
      quantity: orderItem.quantity,
    };

    return output;
  }
}
