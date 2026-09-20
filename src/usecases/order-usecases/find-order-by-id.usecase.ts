import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindOderByIdInputDTO = {
  id: string;
};

export type FindOrderByIdOutputDTO = {
  id: string;
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
};

export class FindOrderByIdUsecase implements Usecase<
  FindOderByIdInputDTO,
  FindOrderByIdOutputDTO
> {
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(orderGateway: OrderGateway) {
    return new FindOrderByIdUsecase(orderGateway);
  }

  public async execute({
    id,
  }: FindOderByIdInputDTO): Promise<FindOrderByIdOutputDTO> {
    let order: Order;

    order = await this.orderGateway.findById(id);

    if (!order) {
      throw new ResourceNotFoundError("Not found a order with submitted id");
    }

    const output = this.presentOutput(order);

    return output;
  }

  private presentOutput(order: Order): FindOrderByIdOutputDTO {
    const output: FindOrderByIdOutputDTO = {
      id: order.id,
      orderNumber: order.orderNumber,
      sellerForeignId: order.sellerForeignId,
      clientForeignId: order.clientForeignId,
    };

    return output;
  }
}
