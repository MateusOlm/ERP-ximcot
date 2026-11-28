import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateOrderItemInputDTO = {
  id: string;
  orderForeignId: string;
  sellingPrice: number;
  discount: number;
  quantity: number;
  productCode: string;
  branchForeignId: string;
};

export type UpdateOrderItemOutputDTO = {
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
};

export class UpdateOrderItemUsecase
  implements Usecase<UpdateOrderItemInputDTO, UpdateOrderItemOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly orderItemGateway: OrderItemsGateway,
    private readonly productGateway: ProductGateway,
    private readonly orderGateway: OrderGateway,
  ) {}

  public static create(
    orderItemGateway: OrderItemsGateway,
    productGateway: ProductGateway,
    orderGateway: OrderGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateOrderItemUsecase(
      orderItemGateway,
      productGateway,
      orderGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }
  public async execute(
    {
      id,
      orderForeignId,
      sellingPrice,
      discount,
      quantity,
      productCode,
      branchForeignId,
    }: UpdateOrderItemInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdateOrderItemOutputDTO> {
    const [existOrderItem, order, permission] = await Promise.all([
      this.orderItemGateway.findById(id),
      this.orderGateway.findById(orderForeignId, branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        OrderItem.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existOrderItem || !order) {
      throw new ResourceNotFoundError(
        "Not found a order item or a product or a order with submitted id",
      );
    }

    const product = await this.productGateway.findByCode(
      productCode,
      order.branch?.company?.id!,
    );

    if (!product) {
      throw new ResourceNotFoundError(
        "Not found a order item or a product or a order with submitted id",
      );
    }

    const updatedOrderItem = OrderItem.create(
      id,
      orderForeignId,
      sellingPrice,
      discount,
      quantity,
      product,
    );

    await this.orderItemGateway.update(updatedOrderItem);

    const output = this.presentOutput(updatedOrderItem);

    return output;
  }

  private presentOutput(orderItem: OrderItem): UpdateOrderItemOutputDTO {
    const output: UpdateOrderItemOutputDTO = {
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

    return output;
  }
}
