import { InvoiceItemGateway } from "@/domain/entities/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-item/invoice-item";

export type FindInvoiceItemByIdInputDto = {
  invoiceForeignId: string;
  productForeignId: string;
};

export type FindInvoiceItemByIdOutputDto = {};

export class FindInvoiceItemByIdUsecase implements Usecase<
  FindInvoiceItemByIdInputDto,
  FindInvoiceItemByIdOutputDto
> {
  private constructor(private invoiceItemGateway: InvoiceItemGateway) {}

  public static create(invoiceItemGateway: InvoiceItemGateway) {
    return new FindInvoiceItemByIdUsecase(invoiceItemGateway);
  }

  async execute({
    invoiceForeignId,
    productForeignId,
  }: FindInvoiceItemByIdInputDto): Promise<FindInvoiceItemByIdOutputDto> {
    let invoiceItem: InvoiceItem;

    invoiceItem = await this.invoiceItemGateway.findById(
      invoiceForeignId,
      productForeignId,
    );

    const output = this.presentOutput(invoiceItem);

    return output;
  }

  private presentOutput(
    invoiceItem: InvoiceItem,
  ): FindInvoiceItemByIdOutputDto {
    const output: FindInvoiceItemByIdOutputDto = {
      invoiceForeignId: invoiceItem.invoiceForeignId,
      productForeignId: invoiceItem.productForeignId,
      quantity: invoiceItem.quantity,
      unitPrice: invoiceItem.unitPrice,
      aliquotaIcms: invoiceItem.aliquotaIcms,
      aliquotaIpi: invoiceItem.aliquotaIpi,
    };

    return output;
  }
}
