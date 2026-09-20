export type InvoiceItemProps = {
  invoiceForeignId: string;
  productForeignId: string;
  quantity: number;
  unitPrice: number;
  aliquotaIcms: number;
  aliquotaIpi: number;
  depositForeignId: string;
};

export class InvoiceItem {
  private constructor(private props: InvoiceItemProps) {}

  public static create(
    invoiceForeignId: string,
    productForeignId: string,
    quantity: number,
    unitPrice: number,
    aliquotaIcms: number,
    aliquotaIpi: number,
    depositForeignId: string,
  ) {
    return new InvoiceItem({
      invoiceForeignId,
      productForeignId,
      quantity,
      unitPrice,
      aliquotaIcms,
      aliquotaIpi,
      depositForeignId,
    });
  }

  public get invoiceForeignId() {
    return this.props.invoiceForeignId;
  }

  public get productForeignId() {
    return this.props.productForeignId;
  }

  public get quantity() {
    return this.props.quantity;
  }

  public get unitPrice() {
    return this.props.unitPrice;
  }

  public get aliquotaIcms() {
    return this.props.aliquotaIcms;
  }

  public get aliquotaIpi() {
    return this.props.aliquotaIpi;
  }

  public get depositForeignId() {
    return this.props.depositForeignId;
  }
}
