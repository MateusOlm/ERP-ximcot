export type ProductProps = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string;
  manufactor: string;
  brand: string | null;
  observation: string | null;
  taxForeignId: string;
  taxConfiguration: string;
  depositForeignId: string | null;
  ncm: string;
  cest: string | null;
  productOrigin: string;
  isEnable: boolean;
};

export class Product {
  private constructor(private props: ProductProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    code: string,
    description: string,
    manufactorCode: string,
    manufactor: string,
    brand: string | null = null,
    observation: string | null = null,
    taxForeignId: string,
    taxConfiguration: string,
    depositForeignId: string | null = null,
    ncm: string,
    cest: string | null = null,
    productOrigin: string,
    isEnable: boolean = true
  ) {
    return new Product({
      id,
      code,
      description,
      manufactorCode,
      manufactor,
      brand,
      observation,
      taxForeignId,
      taxConfiguration,
      depositForeignId,
      ncm,
      cest,
      productOrigin,
      isEnable
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get code(): string {
    return this.props.code;
  }

  public get description(): string {
    return this.props.description;
  }

  public get manufactorCode(): string {
    return this.props.manufactorCode;
  }

  public get manufactor(): string {
    return this.props.manufactor;
  }

  public get brand(): string | null {
    return this.props.brand;
  }

  public get observation(): string | null {
    return this.props.observation;
  }

  public get taxForeignId(): string {
    return this.props.taxForeignId;
  }

  public get taxConfiguration(): string {
    return this.props.taxConfiguration;
  }

  public get depositForeignId(): string | null {
    return this.props.depositForeignId;
  }

  public get ncm(): string {
    return this.props.ncm;
  }

  public get cest(): string | null {
    return this.props.cest;
  }

  public get productOrigin(): string {
    return this.props.productOrigin;
  }

  public get isEnable(): boolean {
    return this.props.isEnable;
  }
}