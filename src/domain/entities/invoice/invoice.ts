export type InvoiceProps = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  cfopForeignId: string;
  transporteForeignId: string;
  manufactorForeignId: string;
};

export class Invoice {
  private constructor(private props: InvoiceProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    invoiceNumber: string,
    freight_type: string,
    cfopForeignId: string,
    transporteForeignId: string,
    manufactorForeignId: string,
  ) {
    return new Invoice({
      id,
      invoiceNumber,
      freight_type,
      cfopForeignId,
      manufactorForeignId,
      transporteForeignId,
    });
  }

  public get id() {
    return this.props.id;
  }
  
  public get invoiceNumber() {
    return this.props.invoiceNumber;
  }
  
  public get freight_type() {
    return this.props.freight_type;
  }
  
  public get cfopForeignId() {
    return this.props.cfopForeignId;
  }
  
  public get manufactorForeignId() {
    return this.props.manufactorForeignId;
  }
  
  public get transporteForeignId() {
    return this.props.transporteForeignId;
  }
  
}
