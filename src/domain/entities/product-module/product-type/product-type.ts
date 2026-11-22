import { productModuleName } from "@/domain/entities/product-module/module-name";
export type ProductTypeProps = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class ProductType {
  private static readonly applicationModuleName = productModuleName;
  private constructor(private props: ProductTypeProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    type: string,
    isSalable: boolean = true,
  ) {
    return new ProductType({
      id,
      type,
      isSalable,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get type(): string {
    return this.props.type;
  }

  public get isSalable(): boolean {
    return this.props.isSalable;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
