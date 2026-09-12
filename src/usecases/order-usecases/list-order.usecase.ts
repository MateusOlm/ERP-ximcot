import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListOrderInputDTO = void;

export type ListOrderOutputDTO = {
  orders: {
    id: string;
    orderNumber: number;
    sellerForeignId: string;
    clientForeignId: string;
  }[];
};

export class ListOrderUsecase implements Usecase<
  ListOrderInputDTO,
  ListOrderOutputDTO
> {
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(orderGateway: OrderGateway) {
    return new ListOrderUsecase(orderGateway);
  }

  public async execute(input: void): Promise<ListOrderOutputDTO> {
    let orders: Order[];

    orders = await this.orderGateway.list();

    const output = this.presentOutput(orders);

    return output;
  }

  private presentOutput(orders: Order[]): ListOrderOutputDTO {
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
