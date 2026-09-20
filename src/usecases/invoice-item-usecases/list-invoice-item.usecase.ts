import { InvoiceItemGateway } from "@/domain/entities/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-item/invoice-item";

export type ListInvoiceItemInputDto = {
  invoiceForeignId: string;
};

export type ListInvoiceItemOutputDto = {
  invoiceItems: {
    invoiceForeignId: string;
    productForeignId: string;
    quantity: number;
    unitPrice: number;
    aliquotaIcms: number;
    aliquotaIpi: number;
    depositForeignId: string;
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

  async execute({
    invoiceForeignId,
  }: ListInvoiceItemInputDto): Promise<ListInvoiceItemOutputDto> {
    let invoiceItems: InvoiceItem[];

    invoiceItems = await this.invoiceItemGateway.list(invoiceForeignId);

    const output = this.presentOutput(invoiceItems);

    return output;
  }

  private presentOutput(invoiceItems: InvoiceItem[]): ListInvoiceItemOutputDto {
    return {
      invoiceItems: invoiceItems.map((invoiceItem) => {
        return {
          invoiceForeignId: invoiceItem.invoiceForeignId,
          productForeignId: invoiceItem.productForeignId,
          quantity: invoiceItem.quantity,
          unitPrice: invoiceItem.unitPrice,
          aliquotaIcms: invoiceItem.aliquotaIcms,
          aliquotaIpi: invoiceItem.aliquotaIpi,
          depositForeignId: invoiceItem.depositForeignId,
        };
      }),
    };
  }
}
