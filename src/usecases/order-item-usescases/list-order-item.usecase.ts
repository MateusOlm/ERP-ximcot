import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListOrderItemInputDTO = void;

export type ListOrderItemOutputDTO = {
  orderItems: {
    id: string;
    orderForeignId: string;
    sellingPrice: number;
    discount: number;
    quantity: number;
    product: {
      id: string;
      code: string;
      description: string;

      manufactor: {
        id: string;
        name: string;
      } | null;
    };
  }[];
};

export class ListOrderItemUsecase
  implements Usecase<ListOrderItemInputDTO, ListOrderItemOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly orderItemGateway: OrderItemsGateway) {}

  public static create(
    orderItemGateway: OrderItemsGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListOrderItemUsecase(orderItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    _input: void,
    authenticatedUsername?: string,
  ): Promise<ListOrderItemOutputDTO> {
    let orderItems: OrderItem[];

    let permission: boolean;
    [orderItems, permission] = await Promise.all([
      this.orderItemGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        OrderItem.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(orderItems);

    return output;
  }

  private presentOutput(orderItems: OrderItem[]): ListOrderItemOutputDTO {
    return {
      orderItems: orderItems.map((orderItem) => ({
        id: orderItem.id,
        orderForeignId: orderItem.orderForeignId,
        sellingPrice: orderItem.sellingPrice,
        discount: orderItem.discount,
        quantity: orderItem.quantity,
        product: {
          id: orderItem.product.id,
          code: orderItem.product.code,
          description: orderItem.product.description,
          manufactor: orderItem.product.manufactor ? {
            id: orderItem.product.manufactor.id,
            name: orderItem.product.manufactor.name,
          } : null,
        },
      })),
    };
  }
}
