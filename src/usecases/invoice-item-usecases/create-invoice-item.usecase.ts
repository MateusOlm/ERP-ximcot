import { InvoiceItemGateway } from "@/domain/entities/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-item/invoice-item";

export type CreateInvoiceItemInputDto = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: number;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
  depositForeignId: string;
};

export type CreateInvoiceItemOutputDto = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: number;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
  depositForeignId: string;
};

export class CreateInvoiceItemUsecase implements Usecase<
  CreateInvoiceItemInputDto,
  CreateInvoiceItemOutputDto
> {
  private constructor(private invoiceItemGateway: InvoiceItemGateway) {}

  public static create(invoiceItemGateway: InvoiceItemGateway) {
    return new CreateInvoiceItemUsecase(invoiceItemGateway);
  }

  async execute({
    invoiceForeignId,
    productForeignId,
    quantity,
    unitPrice,
    aliquotaIcms,
    aliquotaIpi,
    depositForeignId,
  }: CreateInvoiceItemInputDto): Promise<CreateInvoiceItemOutputDto> {
    const newInvoiceItem = InvoiceItem.create(
      invoiceForeignId,
      productForeignId,
      quantity,
      unitPrice,
      aliquotaIcms,
      aliquotaIpi,
      depositForeignId,
    );

    await this.invoiceItemGateway.save(newInvoiceItem);

    const output = this.presentOutput(newInvoiceItem);

    return output;
  }

  private presentOutput(invoiceItem: InvoiceItem): CreateInvoiceItemOutputDto {
    const output: CreateInvoiceItemOutputDto = {
      invoiceForeignId: invoiceItem.invoiceForeignId,
      productForeignId: invoiceItem.productForeignId,
      quantity: invoiceItem.quantity,
      unitPrice: invoiceItem.unitPrice,
      aliquotaIcms: invoiceItem.aliquotaIcms,
      aliquotaIpi: invoiceItem.aliquotaIpi,
      depositForeignId: invoiceItem.depositForeignId,
    };

    return output;
  }
}
