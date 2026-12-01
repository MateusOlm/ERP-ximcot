import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";
import { Order } from "@/domain/entities/order-module/order/order";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";
import { ClientGateway } from "@/domain/entities/partner-module/partner/client/client.gateway";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";

export type UpdateOrderInputDTO = {
  id: string;
  invoiceForeignId: string | null;
  sellerForeignId: string;
  clientForeignId: string;
  operationForeignId: string;
  depositForeignId: string;
  branchForeignId: string;
};

export type UpdateOrderOutputDTO = {
  id: string;
  orderNumber: number;
  invoiceForeignId: string | null;
  operation: {
    id: string;
    name: string;
  };
  seller: {
    id: string;
    name: string;
    telephone: string | null;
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

  deposit: {
    id: string;
    name: string;
  },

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
      manufactorCode: string | null;
      brand: string | null;
      observation: string | null;
      ncm: string | null;
      isEnable: boolean;

      manufactor: {
        id: string;
        name: string;
        document: string;
        email: string | null;
        telephone: string | null;
      } | null;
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
};

export class UpdateOrderUsecase
  implements Usecase<UpdateOrderInputDTO, UpdateOrderOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly orderGateway: OrderGateway,
    private readonly invoiceGateway: InvoiceGateway,
    private readonly sellerGateway: SellerGateway,
    private readonly clientGateway: ClientGateway,
    private readonly operationGateway: OperationGateway,
    private readonly orderItemsGateway: OrderItemsGateway,
    private readonly depositGateway: DepositGateway,
  ) {}

  public static create(
    orderGateway: OrderGateway,
    invoiceGateway: InvoiceGateway,
    sellerGateway: SellerGateway,
    clientGateway: ClientGateway,
    operationGateway: OperationGateway,
    orderItemsGateway: OrderItemsGateway,
    depositGateway: DepositGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateOrderUsecase(
      orderGateway,
      invoiceGateway,
      sellerGateway,
      clientGateway,
      operationGateway,
      orderItemsGateway,
      depositGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      id,
      invoiceForeignId,
      sellerForeignId,
      clientForeignId,
      operationForeignId,
      branchForeignId,
      depositForeignId,
    }: UpdateOrderInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdateOrderOutputDTO> {
    const [existOrder, seller, client, operation, orderItems, deposit, permission] =
      await Promise.all([
        this.orderGateway.findById(id, branchForeignId),
        this.sellerGateway.findById(sellerForeignId),
        this.clientGateway.findById(clientForeignId),
        this.operationGateway.findById(operationForeignId),
        this.orderItemsGateway.listByOrderFk(id),
        this.depositGateway.findById(depositForeignId),
        this.authorizationGateway.canAccessModule(
          authenticatedUsername ?? "",
          Order.moduleName,
          "PUT",
        ),
      ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existOrder || !seller || !client || !operation || !deposit) {
      throw new ResourceNotFoundError(
        "Not found a order or a seller or a client or a operation or a deposit with respective submitted id",
      );
    }

    const updatedOrder = Order.create(
      id,
      existOrder.orderNumber,
      invoiceForeignId,
      seller,
      client,
      operation,
      orderItems,
      deposit,
      existOrder.branch,
    );

    await this.orderGateway.update(updatedOrder);

    const output = this.presentOutput(updatedOrder);

    return output;
  }

  private presentOutput(order: Order): UpdateOrderOutputDTO {
    const output: UpdateOrderOutputDTO = {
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
      deposit: {
        id: order.deposit.id,
        name: order.deposit.name,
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
            manufactor: orderItem.product.manufactor ? {
              id: orderItem.product.manufactor.id,
              name: orderItem.product.manufactor.name,
              document: orderItem.product.manufactor.document,
              email: orderItem.product.manufactor.email,
              telephone: orderItem.product.manufactor.telephone,
            } : null,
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

    return output;
  }
}
