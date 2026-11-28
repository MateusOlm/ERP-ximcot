import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceItemGateway } from "@/domain/entities/invoice-module/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindInvoiceItemByIdInputDto = {
  id: string;
};

export type FindInvoiceItemByIdOutputDto = {
  id: string;
  invoiceForeignId: string;
  quantity: number;
  unitPrice: number;
  icms: number;
  ipi: number;
  deposit: {
    id: string;
    name: string;
  };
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

export class FindInvoiceItemByIdUsecase
  implements Usecase<FindInvoiceItemByIdInputDto, FindInvoiceItemByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private invoiceItemGateway: InvoiceItemGateway) {}

  public static create(
    invoiceItemGateway: InvoiceItemGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindInvoiceItemByIdUsecase(invoiceItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindInvoiceItemByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindInvoiceItemByIdOutputDto> {
    let invoiceItem: InvoiceItem;

    let permission: boolean;
    [invoiceItem, permission] = await Promise.all([
      this.invoiceItemGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        InvoiceItem.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!invoiceItem) {
      throw new ResourceNotFoundError(
        "Not found a invoice item with the submitted id",
      );
    }

    const output = this.presentOutput(invoiceItem);

    return output;
  }

  private presentOutput(
    invoiceItem: InvoiceItem,
  ): FindInvoiceItemByIdOutputDto {
    const output: FindInvoiceItemByIdOutputDto = {
      id: invoiceItem.id,
      invoiceForeignId: invoiceItem.invoiceForeignId,
      quantity: invoiceItem.quantity,
      unitPrice: invoiceItem.unitPrice,
      icms: invoiceItem.icms,
      ipi: invoiceItem.ipi,
      deposit: {
        id: invoiceItem.deposit.id,
        name: invoiceItem.deposit.name,
      },
      product: {
        id: invoiceItem.product.id,
        code: invoiceItem.product.code,
        description: invoiceItem.product.description,
        manufactorCode: invoiceItem.product.manufactorCode,
        brand: invoiceItem.product.brand,
        observation: invoiceItem.product.observation,
        ncm: invoiceItem.product.ncm,
        isEnable: invoiceItem.product.isEnable,
        manufactor: invoiceItem.product.manufactor ? {
          id: invoiceItem.product.manufactor.id,
          name: invoiceItem.product.manufactor.name,
          document: invoiceItem.product.manufactor.document,
          email: invoiceItem.product.manufactor.email,
          telephone: invoiceItem.product.manufactor.telephone,
        } : null,
        tax: {
          id: invoiceItem.product.tax.id,
          aliquotaIcms: invoiceItem.product.tax.aliquotaIcms,
          aliquotaIpi: invoiceItem.product.tax.aliquotaIpi,
          productOrigin: invoiceItem.product.tax.productOrigin,
          taxConfiguration: invoiceItem.product.tax.taxConfiguration,
        },
        productType: {
          id: invoiceItem.product.productType.id,
          type: invoiceItem.product.productType.type,
          isSalable: invoiceItem.product.productType.isSalable,
        },
      },
    };

    return output;
  }
}
