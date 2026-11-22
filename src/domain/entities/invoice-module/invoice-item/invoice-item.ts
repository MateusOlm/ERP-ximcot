import { invoiceModuleName } from "@/domain/entities/invoice-module/module-name";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { Product } from "@/domain/entities/product-module/product/product";

export type InvoiceItemProps = {
  id: string;
  invoiceForeignId: string;
  quantity: number;
  unitPrice: number;
  icms: number;
  ipi: number;

  deposit: Deposit;
  product: Product;
};

export class InvoiceItem {
  private static readonly applicationModuleName = invoiceModuleName;
  private constructor(private props: InvoiceItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    invoiceForeignId: string,
    quantity: number,
    unitPrice: number,
    icms: number,
    ipi: number,
    deposit: Deposit,
    product: Product,
  ) {
    return new InvoiceItem({
      id,
      invoiceForeignId,
      quantity,
      unitPrice,
      icms,
      ipi,
      deposit,
      product,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get invoiceForeignId(): string {
    return this.props.invoiceForeignId;
  }

  public get product(): Product {
    return this.props.product;
  }

  public get quantity(): number {
    return this.props.quantity;
  }

  public get unitPrice(): number {
    return this.props.unitPrice;
  }

  public get icms(): number {
    return this.props.icms;
  }

  public get ipi(): number {
    return this.props.ipi;
  }

  public get deposit(): Deposit {
    return this.props.deposit;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
