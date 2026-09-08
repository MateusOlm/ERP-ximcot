export type SellerProps = {
  id: string;
  name: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  enable: boolean;
};

export class Seller {
  private constructor(private props: SellerProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    document: string | null,
    email: string | null,
    telephone: string | null,
    enable: boolean = true
  ) {
    return new Seller({
      id,
      name,
      document,
      email,
      telephone,
      enable
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get document(): string | null {
    return this.props.document;
  }

  public get email(): string | null {
    return this.props.email;
  }

  public get telephone(): string | null {
    return this.props.telephone;
  }

  public get enable(): boolean {
    return this.props.enable;
  }
}
