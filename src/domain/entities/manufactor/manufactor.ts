export type ManufactorProps = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
};

export class Manufactor {
  private constructor(private props: ManufactorProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    document: string,
    email: string | null = null,
    telephone: string | null = null,
  ) {
    return new Manufactor({ id, name, document, email, telephone });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get document() {
    return this.props.document;
  }

  public get email() {
    return this.props.email;
  }

  public get telephone() {
    return this.props.telephone;
  }
}
