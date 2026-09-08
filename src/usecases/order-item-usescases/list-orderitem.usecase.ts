import { OrderItem } from "@/domain/entities/orderItem/orderItem";
import { OrderItemsGateway } from "@/domain/entities/orderItem/orderItem.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateOrderItemInputDTO = void;

export type CreateOrderItemOutputDTO = {
  orderItems: {
    productForeignId: string;
    orderForeignId: string;
    sellingPrice: number;
    discount: number;
    quantity: number;
  } [];
};

export class CreateOrderItemUsecase implements Usecase<
  CreateOrderItemInputDTO,
  CreateOrderItemOutputDTO
> {
  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(orderItemGateway: OrderItemsGateway) {
    return new CreateOrderItemUsecase(orderItemGateway);
  }

  public async execute(): Promise<CreateOrderItemOutputDTO> {
    let orderItems: OrderItem[];

    orderItems = await this.orderItemGateway.list();

    const output = this.presentOutput(orderItems);

    return output;
  }

  private presentOutput(orderItems: OrderItem[]): CreateOrderItemOutputDTO {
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
