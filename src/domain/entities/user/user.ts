export type UserProps = {
  id: string;
  username: string;
  document: string;
  email: string;
  telephone: string;
  password: string;
};

export class User {
  private constructor(private props: UserProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    username: string,
    document: string,
    email: string,
    telephone: string,
    password: string,
  ) {
    return new User({ id, username, document, email, telephone, password });
  }

  public get id() {
    return this.props.id;
  }

  public get username() {
    return this.props.username;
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

  public get password() {
    return this.props.password;
  }
}
