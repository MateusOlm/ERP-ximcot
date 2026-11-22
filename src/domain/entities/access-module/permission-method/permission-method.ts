import { accessModuleName } from "@/domain/entities/access-module/module-name";
export type PermissionMethodProps = {
  id: string;
  method: string;
};

export class PermissionMethod {
  private static readonly applicationModuleName = accessModuleName;
  private constructor(private props: PermissionMethodProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    method: string,
  ) {
    return new PermissionMethod({
      id,
      method,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get method(): string {
    return this.props.method;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
