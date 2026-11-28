import { accessModuleName } from "@/domain/entities/access-module/module-name";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { optionalDigits, optionalEmail } from "@/domain/entities/field-format";

export type UserProps = {
  id: string;
  username: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  password: string;

  permissions: Permission[];
  employments: Employment[];
};

export class User {
  private static readonly applicationModuleName = accessModuleName;
  private constructor(private props: UserProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    username: string,
    document: string | null,
    email: string | null,
    telephone: string | null,
    password: string,
    permissions: Permission[],
    employments: Employment[],
  ) {
    return new User({
      id,
      username,
      document: optionalDigits(document, "document"),
      email: optionalEmail(email),
      telephone: optionalDigits(telephone, "telephone"),
      password,
      permissions,
      employments,
    });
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

  public get permissions() {
    return this.props.permissions;
  }

  public get employments() {
    return this.props.employments;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
