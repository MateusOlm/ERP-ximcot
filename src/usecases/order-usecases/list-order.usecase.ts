import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateOrderInputDTO = void;

export type CreateOrderOutputDTO = {
  orders: {
    id: string;
    orderNumber: number;
    sellerForeignId: string;
    clientForeignId: string;
  }[];
};

export class CreateOrderUsecase implements Usecase<
  CreateOrderInputDTO,
  CreateOrderOutputDTO
> {
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(orderGateway: OrderGateway) {
    return new CreateOrderUsecase(orderGateway);
  }

  public async execute(input: void): Promise<CreateOrderOutputDTO> {
    let orders: Order[];

    orders = await this.orderGateway.list();

    const output = this.presentOutput(orders);

    return output;
  }

  private presentOutput(orders: Order[]): CreateOrderOutputDTO {
    return {
      orders: orders.map((order) => {
        return {
          id: order.id,
          orderNumber: order.orderNumber,
          sellerForeignId: order.sellerForeignId,
          clientForeignId: order.clientForeignId,
        };
      }),
    };
  }
}
