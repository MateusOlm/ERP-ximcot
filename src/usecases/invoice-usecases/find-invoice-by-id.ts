import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice/invoice";

export type FindInvoiceByIdInputDto = {
  id: string;
};

export type FindInvoiceByIdOutputDto = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  cfopForeignId: string;
  transporteForeignId: string;
  manufactorForeignId: string;
};

export class FindInvoiceByIdUsecase implements Usecase<
  FindInvoiceByIdInputDto,
  FindInvoiceByIdOutputDto
> {
  private constructor(private invoiceGateway: InvoiceGateway) {}

  public static create(invoiceGateway: InvoiceGateway) {
    return new FindInvoiceByIdUsecase(invoiceGateway);
  }

  async execute({
    id,
  }: FindInvoiceByIdInputDto): Promise<FindInvoiceByIdOutputDto> {
    let invoice: Invoice;

    invoice = await this.invoiceGateway.findById(id);

    const output = this.presentOutput(invoice);

    return output;
  }

  private presentOutput(invoice: Invoice): FindInvoiceByIdOutputDto {
    const output: FindInvoiceByIdOutputDto = {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      freight_type: invoice.freight_type,
      cfopForeignId: invoice.cfopForeignId,
      transporteForeignId: invoice.transporteForeignId,
      manufactorForeignId: invoice.manufactorForeignId,
    };

    return output;
  }
}
