export type CompanyProps = {
  id: string;
  name: string;
  root: string;
}

export class Company {
  private constructor(private props: CompanyProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    root: string,
  ) {
    return new Company({ id, name, root });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get root() {
    return this.props.root;
  }
}