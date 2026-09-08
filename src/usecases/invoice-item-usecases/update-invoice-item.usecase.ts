import { InvoiceItemGateway } from "@/domain/entities/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-item/invoice-item";

export type UpdateInvoiceItemInputDto = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: string;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
};

export type UpdateInvoiceItemOutputDto = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: string;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
};

export class UpdateInvoiceItemUsecase implements Usecase<
  UpdateInvoiceItemInputDto,
  UpdateInvoiceItemOutputDto
> {
  private constructor(private invoiceItemGateway: InvoiceItemGateway) {}

  public static create(invoiceItemGateway: InvoiceItemGateway) {
    return new UpdateInvoiceItemUsecase(invoiceItemGateway);
  }

  async execute({
    invoiceForeignId,
    productForeignId,
    quantity,
    unitPrice,
    aliquotaIcms,
    aliquotaIpi,
  }: UpdateInvoiceItemInputDto): Promise<UpdateInvoiceItemOutputDto> {
    const updatedInvoiceItem = InvoiceItem.create(
      invoiceForeignId,
      productForeignId,
      quantity,
      unitPrice,
      aliquotaIcms,
      aliquotaIpi,
    );

    await this.invoiceItemGateway.save(updatedInvoiceItem);

    const output = this.presentOutput(updatedInvoiceItem);

    return output;
  }

  private presentOutput(invoiceItem: InvoiceItem): UpdateInvoiceItemOutputDto {
    const output: UpdateInvoiceItemOutputDto = {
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
