import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice/invoice";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateInvoiceInputDto = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  operationForeignId: string;
  transporteForeignId: string;
  manufactorForeignId: string;
};

export type UpdateInvoiceOutputDto = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  operationForeignId: string;
  transporteForeignId: string;
  manufactorForeignId: string;
};

export class UpdateInvoiceUsecase implements Usecase<
  UpdateInvoiceInputDto,
  UpdateInvoiceOutputDto
> {
  private constructor(private invoiceGateway: InvoiceGateway) {}

  public static create(invoiceGateway: InvoiceGateway) {
    return new UpdateInvoiceUsecase(invoiceGateway);
  }

  async execute({
    id,
    invoiceNumber,
    freight_type,
    operationForeignId,
    transporteForeignId,
    manufactorForeignId,
  }: UpdateInvoiceInputDto): Promise<UpdateInvoiceOutputDto> {
    const existInvoice = await this.invoiceGateway.findById(id);

    if (!existInvoice) {
      throw new ResourceNotFoundError("Not found a invoice with submitted id");
    }
    
    const updatedInvoice = Invoice.create(
      id,
      invoiceNumber,
      freight_type,
      operationForeignId,
      transporteForeignId,
      manufactorForeignId,
    );

    await this.invoiceGateway.save(updatedInvoice);

    const output = this.presentOutput(updatedInvoice);

    return output;
  }

  private presentOutput(invoice: Invoice): UpdateInvoiceOutputDto {
    const output: UpdateInvoiceOutputDto = {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      freight_type: invoice.freight_type,
      operationForeignId: invoice.operationForeignId,
      transporteForeignId: invoice.transporteForeignId,
      manufactorForeignId: invoice.manufactorForeignId,
    };

    return output;
  }
}
