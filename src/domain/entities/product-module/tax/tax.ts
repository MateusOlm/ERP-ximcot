export type TaxProps = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
};

export class Tax {
  private constructor(private props: TaxProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    aliquotaIcms: number,
    aliquotaIpi: number,
    productOrigin: string,
    taxConfiguration: string,
  ) {
    if (aliquotaIcms < 0 || aliquotaIpi < 0) {
      throw new RangeError("Tax rates cannot be negative");
    }

    return new Tax({ id, aliquotaIcms, aliquotaIpi, productOrigin, taxConfiguration });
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
}
