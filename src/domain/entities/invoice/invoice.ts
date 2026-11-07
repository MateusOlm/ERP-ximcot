import { Branch } from "../branch/branch";
import { InvoiceItem } from "../invoice-item/invoice-item";
import { Operation } from "../operation/operation";
import { Order } from "../order/order";
import { Client } from "../partner/client/client";
import { Manufactor } from "../partner/manufactor/manufactor";
import { Transporter } from "../partner/transporter/transporter";
import { Payment } from "../payment/payment";

export type InvoiceProps = {
  id: string;
  invoiceNumber: number;
  freight_type: string;

  operation: Operation;
  order: Order | null;
  partner: Manufactor | Client;
  transporter: Transporter;
  invoiceItems: InvoiceItem[];
  payment: Payment | null;
  branch: Branch;
};

export class Invoice {
  private constructor(private props: InvoiceProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    invoiceNumber: number,
    freight_type: string,
    operation: Operation,
    order: Order | null,
    partner: Manufactor | Client,
    transporter: Transporter,
    invoiceItems: InvoiceItem[] = [],
    payment: Payment | null,
    branch: Branch,
  ) {
    return new Invoice({
      id,
      invoiceNumber,
      freight_type,
      operation,
      order,
      partner,
      transporter,
      invoiceItems,
      payment,
      branch,
    });
  }

  public get id(): string {
    return this.props.id;
  }
  
  public get invoiceNumber(): number {
    return this.props.invoiceNumber;
  }
  
  public get freight_type(): string {
    return this.props.freight_type;
  }
  
  public get operation(): Operation {
    return this.props.operation;
  }
  
  public get order(): Order | null {
    return this.props.order;
  }
  
  public get partner(): Manufactor | Client {
    return this.props.partner;
  }
  
  public get transporter(): Transporter {
    return this.props.transporter;
  }
  
  public get invoiceItems(): InvoiceItem[] {
    return this.props.invoiceItems;
  }
  
  public get payment(): Payment | null {
    return this.props.payment;
  }
  
  public get branch(): Branch {
    return this.props.branch;
  }
}
