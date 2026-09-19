import { Permission } from "@/domain/entities/permission/permission";
import { PermissionGateway } from "@/domain/entities/permission/permission.gateway";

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
    const keys = ["userForeignId","moduleForeignId","permissionMethodForeignId"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Permission[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Permission> {
    const keys = ["userForeignId","moduleForeignId","permissionMethodForeignId"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
