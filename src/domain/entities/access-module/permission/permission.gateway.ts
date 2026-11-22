import { Permission } from "@/domain/entities/access-module/permission/permission";

export interface PermissionGateway {
  save(permission: Permission): Promise<Permission>;
  update(permission: Permission): Promise<Permission>;
  list(): Promise<Permission[]>;
  findByForeignIds(
    userForeignId: string,
    moduleForeignId: string,
    permissionMethodForeignId: string,
  ): Promise<Permission>;
  canAccessModule(
    username: string,
    moduleName: string,
    permissionMethodName: string,
  ): Promise<boolean>;
}
