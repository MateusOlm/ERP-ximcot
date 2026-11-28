import { invoiceModuleName } from "@/domain/entities/invoice-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { Order } from "@/domain/entities/order-module/order/order";
import { Transporter } from "@/domain/entities/partner-module/partner/transporter/transporter";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { Partner } from "../../partner-module/partner/partner";

export type InvoiceProps = {
  id: string;
  invoiceNumber: number;
  freight_type: string | null;

  operation: Operation;
  order: Order | null;
  emitter: Partner | Branch;
  addressee: Partner | Branch;
  transporter: Transporter | null;
  invoiceItems: InvoiceItem[];
  payment: Payment | null;
  branch: Branch;
};

export class Invoice {
  private static readonly applicationModuleName = invoiceModuleName;
  private constructor(private props: InvoiceProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    invoiceNumber: number,
    freight_type: string | null,
    operation: Operation,
    order: Order | null,
    emitter: Partner | Branch,
    addressee: Partner | Branch,
    transporter: Transporter | null,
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
      emitter,
      addressee,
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

  public get freight_type(): string | null {
    return this.props.freight_type;
  }

  public get operation(): Operation {
    return this.props.operation;
  }

  public get order(): Order | null {
    return this.props.order;
  }

  public get emitter(): Partner | Branch {
    return this.props.emitter;
  }

  public get addressee(): Partner | Branch {
    return this.props.addressee;
  }

  public get externalParty(): Partner {
    return (
      this.props.operation.isInput ? this.props.emitter : this.props.addressee
    ) as Partner;
  }

  public get transporter(): Transporter | null {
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

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
