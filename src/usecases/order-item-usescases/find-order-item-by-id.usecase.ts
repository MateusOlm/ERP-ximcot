import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { OrderItemsGateway } from "@/domain/entities/order-module/order-item/order-item.gateway";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindOrderItemByIdInputDTO = {
  id: string;
};

export type FindOrderItemByIdOutputDTO = {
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

export class FindOrderItemByIdUsecase
  implements Usecase<FindOrderItemByIdInputDTO, FindOrderItemByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly orderItemGateway: OrderItemsGateway,
    private readonly productGateway: ProductGateway,
  ) {}

  public static create(
    orderItemGateway: OrderItemsGateway,
    productGateway: ProductGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindOrderItemByIdUsecase(
      orderItemGateway,
      productGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindOrderItemByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindOrderItemByIdOutputDTO> {
    let orderItem: OrderItem;

    let permission: boolean;
    [orderItem, permission] = await Promise.all([
      this.orderItemGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        OrderItem.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!orderItem) {
      throw new ResourceNotFoundError(
        "Not found a order item with submitted id",
      );
    }

    const output = this.presentOutput(orderItem);

    return output;
  }

  private presentOutput(orderItem: OrderItem): FindOrderItemByIdOutputDTO {
    const output: FindOrderItemByIdOutputDTO = {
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
