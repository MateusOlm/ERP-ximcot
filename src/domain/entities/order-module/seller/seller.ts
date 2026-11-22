import { orderModuleName } from "@/domain/entities/order-module/module-name";
export type SellerProps = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class Seller {
  private static readonly applicationModuleName = orderModuleName;
  private constructor(private props: SellerProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    document: string,
    email: string | null,
    telephone: string | null,
    isEnable: boolean = true,
  ) {
    return new Seller({
      id,
      name,
      document,
      email,
      telephone,
      isEnable,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get document(): string {
    return this.props.document;
  }

  public get email(): string | null {
    return this.props.email;
  }

  public get telephone(): string | null {
    return this.props.telephone;
  }

  public get isEnable(): boolean {
    return this.props.isEnable;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
