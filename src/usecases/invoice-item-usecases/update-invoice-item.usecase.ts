import { InvoiceItemGateway } from "@/domain/entities/invoice-item/invoice-item.gateway";
import { Usecase } from "../usecases";
import { InvoiceItem } from "@/domain/entities/invoice-item/invoice-item";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateInvoiceItemInputDto = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: number;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
  depositForeignId: string;
};

export type UpdateInvoiceItemOutputDto = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: number;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
  depositForeignId: string;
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
    depositForeignId,
  }: UpdateInvoiceItemInputDto): Promise<UpdateInvoiceItemOutputDto> {
    const existInvoiceItem = await this.invoiceItemGateway.findById(invoiceForeignId, productForeignId);

    if (!existInvoiceItem) {
      throw new ResourceNotFoundError("Not found a invoice item with submitted id");
    }
    
    const updatedInvoiceItem = InvoiceItem.create(
      invoiceForeignId,
      productForeignId,
      quantity,
      unitPrice,
      aliquotaIcms,
      aliquotaIpi,
      depositForeignId,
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
      depositForeignId: invoiceItem.depositForeignId,
    };

    return output;
  }
}
