import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice/invoice";

export type ListInvoiceInputDto = void;

export type ListInvoiceOutputDto = {
  invoices: {
    id: string;
    invoiceNumber: string;
    freight_type: string;
    operationForeignId: string;
    transporteForeignId: string;
    manufactorForeignId: string;
  }[];
};

export class ListInvoiceUsecase implements Usecase<
  ListInvoiceInputDto,
  ListInvoiceOutputDto
> {
  private constructor(private invoiceGateway: InvoiceGateway) {}

  public static create(invoiceGateway: InvoiceGateway) {
    return new ListInvoiceUsecase(invoiceGateway);
  }

  async execute(): Promise<ListInvoiceOutputDto> {
    let invoices: Invoice[];

    invoices = await this.invoiceGateway.list();

    const output = this.presentOutput(invoices);

    return output;
  }

  private presentOutput(invoices: Invoice[]): ListInvoiceOutputDto {
    return {
      invoices: invoices.map((invoice) => {
        return {
          id: invoice.id,
          invoiceNumber: invoice.invoiceNumber,
          freight_type: invoice.freight_type,
          operationForeignId: invoice.operationForeignId,
          transporteForeignId: invoice.transporteForeignId,
          manufactorForeignId: invoice.manufactorForeignId,
        };
      }),
    };
  }
}
