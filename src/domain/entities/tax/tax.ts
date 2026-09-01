export type TaxProps = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  icms: number;
  ipi: number;
};

export class Tax {
  private constructor(private props: TaxProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    aliquotaIcms: number,
    aliquotaIpi: number,
    icms: number,
    ipi: number,
  ) {
    return new Tax({ id, aliquotaIcms, aliquotaIpi, icms, ipi });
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

  public get icms(): number {
    return this.props.icms;
  }

  public get ipi(): number {
    return this.props.ipi;
  }
}
