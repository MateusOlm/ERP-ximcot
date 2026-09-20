import { OrderItem } from "@/domain/entities/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-item/order-item.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindOrderItemByIdInputDTO = {
  productForeignId: string;
  orderForeignId: string;
};

export type FindOrderItemByIdOutputDTO = {
  productForeignId: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
};

export class FindOrderItemByIdUsecase implements Usecase<
  FindOrderItemByIdInputDTO,
  FindOrderItemByIdOutputDTO
> {
  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(orderItemGateway: OrderItemsGateway) {
    return new FindOrderItemByIdUsecase(orderItemGateway);
  }

  public async execute({
    productForeignId,
    orderForeignId,
  }: FindOrderItemByIdInputDTO): Promise<FindOrderItemByIdOutputDTO> {
    let orderItem: OrderItem;

    orderItem = await this.orderItemGateway.findByProductFkAndOrderFK(
      productForeignId,
      orderForeignId,
    );

    if (!orderItem) {
      throw new ResourceNotFoundError(
        "Not found a order item with submitted id",
      );
    }

    const output = this.presentOutput(orderItem);

    return output;
  }

  private presentOutput(orderitem: OrderItem): FindOrderItemByIdOutputDTO {
    const output: FindOrderItemByIdOutputDTO = {
      productForeignId: orderitem.productForeignId,
      orderForeignId: orderitem.orderForeignId,
      sellingPrice: orderitem.sellingPrice,
      discount: orderitem.discount,
      quantity: orderitem.quantity,
    };

    return output;
  }
}
