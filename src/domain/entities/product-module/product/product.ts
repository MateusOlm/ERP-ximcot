import { productModuleName } from "@/domain/entities/product-module/module-name";
import { Company } from "@/domain/entities/company-module/company/company";
import { Manufactor } from "@/domain/entities/partner-module/partner/manufactor/manufactor";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { Tax } from "@/domain/entities/product-module/tax/tax";

export type ProductProps = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string | null;
  brand: string | null;
  observation: string | null;
  ncm: string | null;
  isEnable: boolean;

  manufactor: Manufactor | null;
  tax: Tax | null;
  productType: ProductType;
  company: Company;
};

export class Product {
  private static readonly applicationModuleName = productModuleName;

  private constructor(private props: ProductProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    code: string,
    description: string,
    manufactorCode: string | null,
    brand: string | null = null,
    observation: string | null = null,
    ncm: string | null,
    isEnable: boolean = true,
    manufactor: Manufactor | null,
    tax: Tax | null,
    productType: ProductType,
    company: Company,
  ) {
    return new Product({
      id,
      code,
      description,
      manufactorCode,
      brand,
      observation,
      ncm,
      isEnable,
      manufactor,
      tax,
      productType,
      company,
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

  public get manufactorCode(): string | null {
    return this.props.manufactorCode;
  }

  public get brand(): string | null {
    return this.props.brand;
  }

  public get observation(): string | null {
    return this.props.observation;
  }

  public get ncm(): string | null {
    return this.props.ncm;
  }

  public get isEnable(): boolean {
    return this.props.isEnable;
  }

  public get manufactor(): Manufactor | null {
    return this.props.manufactor;
  }

  public get tax(): Tax {
    if (!this.props.tax) {
      throw new Error("Product does not have a tax configuration");
    }

    return this.props.tax;
  }

  public get optionalTax(): Tax | null {
    return this.props.tax;
  }

  public get productType(): ProductType {
    return this.props.productType;
  }

  public get company(): Company {
    return this.props.company;
  }

  public static get modeuleName(): string {
    return this.modeuleName;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
