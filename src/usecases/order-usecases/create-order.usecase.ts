import { BranchGateway } from "@/domain/entities/branch/branch.gateway";
import { Order } from "@/domain/entities/order/order";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { ClientGateway } from "@/domain/entities/partner/client/client.gateway";
import { SellerGateway } from "@/domain/entities/seller/seller.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreateOrderInputDTO = {
  orderNumber: number;
  sellerForeignId: string;
  clientForeignId: string;
  branchForeignId: string;
};

export type CreateOrderOutputDTO = {
  id: string;
  orderNumber: number;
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
  orderItems: {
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
};

export class CreateOrderUsecase implements Usecase<
  CreateOrderInputDTO,
  CreateOrderOutputDTO
> {
  private constructor(
    private readonly orderGateway: OrderGateway,
    private readonly sellerGateway: SellerGateway,
    private readonly clientGateway: ClientGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    orderGateway: OrderGateway,
    sellerGateway: SellerGateway,
    clientGateway: ClientGateway,
    branchGateway: BranchGateway
  ) {
    return new CreateOrderUsecase(orderGateway, sellerGateway, clientGateway, branchGateway);
  }

  public async execute({
    orderNumber,
    sellerForeignId,
    clientForeignId,
    branchForeignId
  }: CreateOrderInputDTO): Promise<CreateOrderOutputDTO> {
    const [existOrder, seller, client, branch] = await Promise.all([
      this.orderGateway.findByOrderNumber(orderNumber),
      this.sellerGateway.findById(sellerForeignId),
      this.clientGateway.findById(clientForeignId),
      this.branchGateway.findById(branchForeignId)
    ]);

    if (!seller || !client || !branch) {
      throw new ResourceNotFoundError(
        "Not found a seller or a client or a branch with submitted id",
      );
    }

    if (existOrder) {
      throw new ResourceAlreadyExistError(
        "Already exist a order with submitted order number",
      );
    }

    const newOrder = Order.create(
      undefined,
      orderNumber,
      seller,
      client,
      undefined,
    );

    await this.orderGateway.save(newOrder);

    const output = this.presentOutput(newOrder);

    return output;
  }

  private presentOutput(order: Order): CreateOrderOutputDTO {
    const output: CreateOrderOutputDTO = {
      id: order.id,
      orderNumber: order.orderNumber,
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
    return output;
  }
}
