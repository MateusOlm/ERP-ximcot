import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateOrderInputDTO = {
  id: string;
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
};

export type UpdateOrderOutputDTO = {
  id: string;
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
};

export class UpdateOrderUsecase implements Usecase<
  UpdateOrderInputDTO,
  UpdateOrderOutputDTO
> {
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(orderGateway: OrderGateway) {
    return new UpdateOrderUsecase(orderGateway);
  }

  public async execute({
    id,
    orderNumber,
    sellerForeignId,
    clientForeignId,
  }: UpdateOrderInputDTO): Promise<UpdateOrderOutputDTO> {

    const existOrder = await this.orderGateway.findById(id);

    if (!existOrder) {
      throw new ResourceNotFoundError("Not found a order with submitted id");
    }

    const updatedOrder = Order.create(
      id,
      orderNumber,
      sellerForeignId,
      clientForeignId,
    );

    await this.orderGateway.update(updatedOrder);

    const output = this.presentOutput(updatedOrder);

    return output;
  }

  private presentOutput(order: Order): UpdateOrderOutputDTO {
    const output: UpdateOrderOutputDTO = {
      id: order.id,
      orderNumber: order.orderNumber,
      sellerForeignId: order.sellerForeignId,
      clientForeignId: order.clientForeignId,
    };

    return output;
  }
}
