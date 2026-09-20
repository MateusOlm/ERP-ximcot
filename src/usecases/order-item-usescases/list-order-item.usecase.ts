import { OrderItem } from "@/domain/entities/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-item/order-item.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListOrderItemInputDTO = void;

export type ListOrderItemOutputDTO = {
  orderItems: {
    productForeignId: string;
    orderForeignId: string;
    sellingPrice: number;
    discount: number;
    quantity: number;
  } [];
};

export class CreateOrderItemUsecase implements Usecase<
  ListOrderItemInputDTO,
  ListOrderItemOutputDTO
> {
  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(orderItemGateway: OrderItemsGateway) {
    return new CreateOrderItemUsecase(orderItemGateway);
  }

  public async execute(): Promise<ListOrderItemOutputDTO> {
    let orderItems: OrderItem[];

    orderItems = await this.orderItemGateway.list();

    const output = this.presentOutput(orderItems);

    return output;
  }

  private presentOutput(orderItems: OrderItem[]): ListOrderItemOutputDTO {
    return {
      orderItems: orderItems.map((orderItems) => {
        return {
          productForeignId: orderItems.productForeignId,
          orderForeignId: orderItems.orderForeignId,
          sellingPrice: orderItems.sellingPrice,
          discount: orderItems.discount,
          quantity: orderItems.quantity,
        };
      }),
    };
  }
}
