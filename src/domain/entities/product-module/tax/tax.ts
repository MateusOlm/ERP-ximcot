import { productModuleName } from "@/domain/entities/product-module/module-name";
export type TaxProps = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
  productForeignId: string;
};

export class Tax {
  private static readonly applicationModuleName = productModuleName;
  private constructor(private props: TaxProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    aliquotaIcms: number,
    aliquotaIpi: number,
    productOrigin: string,
    taxConfiguration: string,
    productForeignId: string,
  ) {
    if (aliquotaIcms < 0 || aliquotaIpi < 0) {
      throw new RangeError("Tax rates cannot be negative");
    }

    return new Tax({
      id,
      aliquotaIcms,
      aliquotaIpi,
      productOrigin,
      taxConfiguration,
      productForeignId,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get aliquotaIcms(): number {
    return this.props.aliquotaIcms;
  }

  public get aliquotaIpi(): number {
    return this.props.aliquotaIpi;
  }

  public get productOrigin(): string {
    return this.props.productOrigin;
  }

  public get taxConfiguration(): string {
    return this.props.taxConfiguration;
  }

  public get productForeignId(): string {
    return this.props.productForeignId;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
