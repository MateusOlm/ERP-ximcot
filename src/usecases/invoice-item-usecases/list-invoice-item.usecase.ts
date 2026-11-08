import { InvoiceItemGateway } from "@/domain/entities/invoice-module/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";

export type ListInvoiceItemInputDto = void;

export type ListInvoiceItemOutputDto = {
  invoiceItems: {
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

export class ListInvoiceItemUsecase implements Usecase<
  ListInvoiceItemInputDto,
  ListInvoiceItemOutputDto
> {
  private constructor(private invoiceItemGateway: InvoiceItemGateway) {}

  public static create(invoiceItemGateway: InvoiceItemGateway) {
    return new ListInvoiceItemUsecase(invoiceItemGateway);
  }

  async execute(): Promise<ListInvoiceItemOutputDto> {
    let invoiceItems: InvoiceItem[];

    invoiceItems = await this.invoiceItemGateway.list();

    const output = this.presentOutput(invoiceItems);

    return output;
  }

  private presentOutput(invoiceItems: InvoiceItem[]): ListInvoiceItemOutputDto {
    return {
      invoiceItems: invoiceItems.map((invoiceItem) => {
        return {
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
            manufactor: {
              id: invoiceItem.product.manufactor.id,
              name: invoiceItem.product.manufactor.name,
              document: invoiceItem.product.manufactor.document,
              email: invoiceItem.product.manufactor.email,
              telephone: invoiceItem.product.manufactor.telephone,
            },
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
      }),
    };
  }
}
