import { InvoiceItem } from "../invoice-item/invoice-item";
import { Operation } from "../operation/operation";
import { Manufactor } from "../partner/manufactor/manufactor";
import { Transporter } from "../partner/transporter/transporter";

export type InvoiceProps = {
  id: string;
  invoiceNumber: string;
  freight_type: string;

  operation: Operation;
  manufactor: Manufactor;
  transporter: Transporter;
  invoiceItems: InvoiceItem[];
};

export class Invoice {
  private constructor(private props: InvoiceProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    invoiceNumber: string,
    freight_type: string,
    operation: Operation,
    manufactor: Manufactor,
    transporter: Transporter,
    invoiceItems: InvoiceItem[] = [],
  ) {
    return new Invoice({
      id,
      invoiceNumber,
      freight_type,
      operation,
      manufactor,
      transporter,
      invoiceItems
    });
  }

  public get id(): string {
    return this.props.id;
  }
  
  public get invoiceNumber(): string {
    return this.props.invoiceNumber;
  }
  
  public get freight_type(): string {
    return this.props.freight_type;
  }
  
  public get operation(): Operation {
    return this.props.operation;
  }
  
  public get manufactor(): Manufactor {
    return this.props.manufactor;
  }
  
  public get transporter(): Transporter {
    return this.props.transporter;
  }
  
  public get invoiceItems(): InvoiceItem[] {
    return this.props.invoiceItems;
  }
}
