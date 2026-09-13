import { PermissionMethod } from "./permission-method";

export interface PermissionMethodGateway {
  save(permissionMethod: PermissionMethod): Promise<PermissionMethod>;
  update(permissionMethod: PermissionMethod): Promise<PermissionMethod>;
  list(): Promise<PermissionMethod[]>;
  findById(id: string): Promise<PermissionMethod>;
}
