import { OrderItem } from "@/domain/entities/orderItem/orderItem";
import { OrderItemsGateway } from "@/domain/entities/orderItem/orderItem.gateway";
import { Usecase } from "@/usecases/usecases";

export type FindOrderItemByIdInputDTO = {
  id: string;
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
    id,
  }: FindOrderItemByIdInputDTO): Promise<FindOrderItemByIdOutputDTO> {
    let orderItem: OrderItem;

    orderItem = await this.orderItemGateway.findById(id);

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
