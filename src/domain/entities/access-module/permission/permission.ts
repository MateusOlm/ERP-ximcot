import { Module } from "@/domain/entities/access-module/module/module";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";

export type PermissionProps = {
  userForeignId: string;
  isEnable: boolean;
  
  module: Module;
  permissionMethod: PermissionMethod;
};

export class Permission {
  private constructor(private props: PermissionProps) {}

  public static create(
    userForeignId: string,
    isEnable: boolean,
    module: Module,
    permissionMethod: PermissionMethod,
  ) {
    return new Permission({
      userForeignId,
      isEnable,
      module,
      permissionMethod,
    });
  }

  public get userForeignId() {
    return this.props.userForeignId;
  }

  public get isEnable(): boolean {
    return this.props.isEnable;
  }

  public get module() {
    return this.props.module;
  }

  public get permissionMethod() {
    return this.props.permissionMethod;
  }
}
