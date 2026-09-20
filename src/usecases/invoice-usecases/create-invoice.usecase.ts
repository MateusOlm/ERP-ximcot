import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice/invoice";

export type CreateInvoiceInputDto = {
  invoiceNumber: string;
  freight_type: string;
  operationForeignId: string;
  transporteForeignId: string;
  manufactorForeignId: string;
};

export type CreateInvoiceOutputDto = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  operationForeignId: string;
  transporteForeignId: string;
  manufactorForeignId: string;
};

export class CreateInvoiceUsecase implements Usecase<
  CreateInvoiceInputDto,
  CreateInvoiceOutputDto
> {
  private constructor(private invoiceGateway: InvoiceGateway) {}

  public static create(invoiceGateway: InvoiceGateway) {
    return new CreateInvoiceUsecase(invoiceGateway);
  }

  async execute({
    invoiceNumber,
    freight_type,
    operationForeignId,
    transporteForeignId,
    manufactorForeignId,
  }: CreateInvoiceInputDto): Promise<CreateInvoiceOutputDto> {
    const newInvoice = Invoice.create(
      undefined,
      invoiceNumber,
      freight_type,
      operationForeignId,
      transporteForeignId,
      manufactorForeignId,
    );

    await this.invoiceGateway.save(newInvoice);

    const output = this.presentOutput(newInvoice);

    return output;
  }

  private presentOutput(invoice: Invoice): CreateInvoiceOutputDto {
    const output: CreateInvoiceOutputDto = {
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
