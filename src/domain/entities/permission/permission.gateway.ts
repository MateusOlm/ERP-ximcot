import { Permission } from "./permission";

export interface PermissionGateway {
  save(permission: Permission): Promise<Permission>;
  update(permission: Permission): Promise<Permission>;
  list(): Promise<Permission[]>;
  findByForeignIds(userForeignId: string,
  moduleForeignId: string,
  permissionMethodForeignId: string): Promise<Permission>;
}
