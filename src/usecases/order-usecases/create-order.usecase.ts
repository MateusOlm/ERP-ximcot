import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreateOrderInputDTO = {
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
};

export type CreateOrderOutputDTO = {
  id: string;
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
};

export class CreateOrderUsecase implements Usecase<
  CreateOrderInputDTO,
  CreateOrderOutputDTO
> {
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(orderGateway: OrderGateway) {
    return new CreateOrderUsecase(orderGateway);
  }

  public async execute({
    orderNumber,
    sellerForeignId,
    clientForeignId,
  }: CreateOrderInputDTO): Promise<CreateOrderOutputDTO> {

    const existOrder = await this.orderGateway.findByOrderNumber(orderNumber);

    if (existOrder) {
      throw new ResourceAlreadyExistError("Already exist a order with submitted order number");
    }

    const newOrder = Order.create(
      undefined,
      orderNumber,
      sellerForeignId,
      clientForeignId,
    );

    await this.orderGateway.save(newOrder);

    const output = this.presentOutput(newOrder);

    return output;
  }

  private presentOutput(order: Order): CreateOrderOutputDTO {
    const output: CreateOrderOutputDTO = {
      id: order.id,
      orderNumber: order.orderNumber,
      sellerForeignId: order.sellerForeignId,
      clientForeignId: order.clientForeignId,
    };

    return output;
  }
}
