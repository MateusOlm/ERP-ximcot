import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type DeleteOrderItemInputDTO = {
  id: string;
};

export type DeleteOrderItemOutputDTO = void;

export class DeleteOrderItemUsecase
  implements Usecase<DeleteOrderItemInputDTO, DeleteOrderItemOutputDTO>
{
  private authorizationGateway!: PermissionGateway;

  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(
    orderItemGateway: OrderItemsGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new DeleteOrderItemUsecase(orderItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: DeleteOrderItemInputDTO,
    authenticatedUsername?: string,
  ): Promise<DeleteOrderItemOutputDTO> {
    const permission = await this.authorizationGateway.canAccessModule(
      authenticatedUsername ?? "",
      OrderItem.moduleName,
      "DELETE",
    );

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const deleted = await this.orderItemGateway.deleteOrderItem(id);

    if (!deleted) {
      throw new ResourceNotFoundError("Not found a order item with submitted id");
    }
  }
}
