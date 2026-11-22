import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Order } from "@/domain/entities/order-module/order/order";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListOrderInputDTO = {
  branchForeignId: string;
};

export type ListOrderOutputDTO = {
  orders: {
    id: string;
    orderNumber: number;
    invoiceForeignId: string | null;
    seller: {
      id: string;
      name: string;
      telephone: string | null;
    };
    operation: {
      id: string;
      name: string;
    };
    client: {
      id: string;
      name: string;
      companyName: string;
      document: string;
      email: string | null;
      telephone: string | null;
      cepCode: string;
      street: string;
      homeNumber: string;
      state: string;
      city: string;
      neighborhood: string;
      addressComplementInfo: string | null;
      additionalAddressInfo: string | null;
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
        manufactorCode: string;
        brand: string | null;
        observation: string | null;
        ncm: string;
        isEnable: boolean;

        manufactor: {
          id: string;
          name: string;
          document: string;
          email: string | null;
          telephone: string | null;
        };
        tax: {
          id: string;
          aliquotaIcms: number;
          aliquotaIpi: number;
          productOrigin: string;
          taxConfiguration: string;
        };
        productType: {
          id: string;
          type: string;
          isSalable: boolean;
        };
      };
    }[];
  }[];
};

export class ListOrderUsecase
  implements Usecase<ListOrderInputDTO, ListOrderOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly orderGateway: OrderGateway) {}

  public static create(
    orderGateway: OrderGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListOrderUsecase(orderGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { branchForeignId }: ListOrderInputDTO,
    authenticatedUsername?: string,
  ): Promise<ListOrderOutputDTO> {
    let orders: Order[];

    let permission: boolean;
    [orders, permission] = await Promise.all([
      this.orderGateway.list(branchForeignId),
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

  private presentOutput(orders: Order[]): ListOrderOutputDTO {
    return {
      orders: orders.map((order) => {
        return {
          id: order.id,
          orderNumber: order.orderNumber,
          invoiceForeignId: order.invoiceForeignId,
          operation: {
            id: order.operation.id,
            name: order.operation.name,
          },
          seller: {
            id: order.seller.id,
            name: order.seller.name,
            telephone: order.seller.telephone,
          },
          client: {
            id: order.client.id,
            name: order.client.name,
            companyName: order.client.companyName,
            document: order.client.document,
            email: order.client.email,
            telephone: order.client.telephone,
            cepCode: order.client.cepCode,
            street: order.client.street,
            homeNumber: order.client.homeNumber,
            state: order.client.state,
            city: order.client.city,
            neighborhood: order.client.neighborhood,
            addressComplementInfo: order.client.addressComplementInfo,
            additionalAddressInfo: order.client.additionalAddressInfo,
          },
          orderItems: order.orderItems.map((orderItem) => {
            return {
              id: orderItem.id,
              orderForeignId: orderItem.orderForeignId,
              sellingPrice: orderItem.sellingPrice,
              discount: orderItem.discount,
              quantity: orderItem.quantity,
              product: {
                id: orderItem.product.id,
                code: orderItem.product.code,
                description: orderItem.product.description,
                manufactorCode: orderItem.product.manufactorCode,
                brand: orderItem.product.brand,
                observation: orderItem.product.observation,
                ncm: orderItem.product.ncm,
                isEnable: orderItem.product.isEnable,
                manufactor: {
                  id: orderItem.product.manufactor.id,
                  name: orderItem.product.manufactor.name,
                  document: orderItem.product.manufactor.document,
                  email: orderItem.product.manufactor.email,
                  telephone: orderItem.product.manufactor.telephone,
                },
                tax: {
                  id: orderItem.product.tax.id,
                  aliquotaIcms: orderItem.product.tax.aliquotaIcms,
                  aliquotaIpi: orderItem.product.tax.aliquotaIpi,
                  productOrigin: orderItem.product.tax.productOrigin,
                  taxConfiguration: orderItem.product.tax.taxConfiguration,
                },
                productType: {
                  id: orderItem.product.productType.id,
                  type: orderItem.product.productType.type,
                  isSalable: orderItem.product.productType.isSalable,
                },
              },
            };
          }),
        };
      }),
    };
  }
}
