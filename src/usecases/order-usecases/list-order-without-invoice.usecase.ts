import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Order } from "@/domain/entities/order-module/order/order";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListOrderWithoutInvoiceInputDTO = {
  branchForeignId: string;
};

export type ListOrderWithoutInvoiceOutputDTO = {
  orders: {
    id: string;
    orderNumber: number;
    invoiceForeignId: string | null;
    seller: {
      id: string;
      name: string;
    };
    operation: {
      id: string;
      name: string;
    };
    client: {
      id: string;
      name: string;
    };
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
  }[];
};

export class ListOrderWithoutInvoiceUsecase
  implements
    Usecase<ListOrderWithoutInvoiceInputDTO, ListOrderWithoutInvoiceOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(
    orderGateway: OrderGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListOrderWithoutInvoiceUsecase(orderGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { branchForeignId }: ListOrderWithoutInvoiceInputDTO,
    authenticatedUsername?: string,
  ): Promise<ListOrderWithoutInvoiceOutputDTO> {
    let orders: Order[];

    let permission: boolean;
    [orders, permission] = await Promise.all([
      this.orderGateway.listOrderWithoutInvoice(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Order.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(orders);

    return output;
  }

  private presentOutput(orders: Order[]): ListOrderWithoutInvoiceOutputDTO {
    return {
      orders: orders.map((order) => ({
        id: order.id,
        orderNumber: order.orderNumber,
        invoiceForeignId: order.invoiceForeignId
          ? order.invoiceForeignId
          : null,
        seller: {
          id: order.seller.id,
          name: order.seller.name,
        },
        operation: {
          id: order.operation.id,
          name: order.operation.name,
        },
        client: {
          id: order.client.id,
          name: order.client.name,
        },
        orderItems: order.orderItems.map((orderItem) => ({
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
      })),
    };
  }
}
