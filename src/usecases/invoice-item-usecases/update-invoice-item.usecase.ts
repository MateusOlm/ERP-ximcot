import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceItemGateway } from "@/domain/entities/invoice-module/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";

export type UpdateInvoiceItemInputDto = {
  id: string;
  invoiceForeignId: string;
  quantity: number;
  unitPrice: number;
  icms: number;
  ipi: number;
  depositForeignId: string;
  productForeignId: string;
};

export type UpdateInvoiceItemOutputDto = {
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

export class UpdateInvoiceItemUsecase
  implements Usecase<UpdateInvoiceItemInputDto, UpdateInvoiceItemOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly invoiceItemGateway: InvoiceItemGateway,
    private readonly productGateway: ProductGateway,
    private readonly depositGateway: DepositGateway,
    private readonly invoiceGateway: InvoiceGateway,
  ) {}

  public static create(
    invoiceItemGateway: InvoiceItemGateway,
    productGateway: ProductGateway,
    depositGateway: DepositGateway,
    invoiceGateway: InvoiceGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateInvoiceItemUsecase(
      invoiceItemGateway,
      productGateway,
      depositGateway,
      invoiceGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      id,
      invoiceForeignId,
      quantity,
      unitPrice,
      icms,
      ipi,
      depositForeignId,
      productForeignId,
    }: UpdateInvoiceItemInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateInvoiceItemOutputDto> {
    const [existInvoiceItem, existInvoice, permission] = await Promise.all([
      this.invoiceItemGateway.findById(id),
      this.invoiceGateway.findById(invoiceForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        InvoiceItem.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existInvoiceItem || !existInvoice) {
      throw new ResourceNotFoundError(
        "Not found a invoice item or a invoice or a deposit or a product with submitted id",
      );
    }

    const [deposit, product] = await Promise.all([
      this.depositGateway.findById(depositForeignId, existInvoice.branch?.id),
      this.productGateway.findById(
        productForeignId,
        existInvoice.branch?.company?.id!,
      ),
    ]);

    if (!deposit || !product) {
      throw new ResourceNotFoundError(
        "Not found a invoice item or a invoice or a deposit or a product with submitted id",
      );
    }

    const updatedInvoiceItem = InvoiceItem.create(
      id,
      invoiceForeignId,
      quantity,
      unitPrice,
      icms,
      ipi,
      deposit,
      product,
    );

    await this.invoiceItemGateway.update(updatedInvoiceItem);

    const output = this.presentOutput(updatedInvoiceItem);

    return output;
  }

  private presentOutput(invoiceItem: InvoiceItem): UpdateInvoiceItemOutputDto {
    const output: UpdateInvoiceItemOutputDto = {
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
