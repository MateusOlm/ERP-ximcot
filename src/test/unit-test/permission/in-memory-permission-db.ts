import { Permission } from "@/domain/entities/access-module/permission/permission";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";

export class InMemoryPermissionDb implements PermissionGateway {
  private constructor(public readonly items: Permission[]) {}

  public static create(items: Permission[] = []) {
    return new InMemoryPermissionDb([...items]);
  }

  async save(entity: Permission): Promise<Permission> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Permission): Promise<Permission> {
    const index = this.items.findIndex(
      (item) =>
        item.userForeignId === entity.userForeignId &&
        item.module.id === entity.module.id &&
        item.permissionMethod.id === entity.permissionMethod.id,
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Permission[]> {
    return [...this.items];
  }

  async findByForeignIds(...values: string[]): Promise<Permission> {
    return this.items.find(
      (item) =>
        item.userForeignId === values[0] &&
        item.module.id === values[1] &&
        item.permissionMethod.id === values[2],
    )!;
  }

  async canAccessModule(
    username: string,
    moduleName: string,
    permissionMethodName: string,
  ): Promise<boolean> {
    return this.items.some(
      (item) =>
        item.userForeignId === username &&
        item.module.applicationModule === moduleName &&
        item.permissionMethod.method === permissionMethodName &&
        item.isEnable,
    );
  }
}
