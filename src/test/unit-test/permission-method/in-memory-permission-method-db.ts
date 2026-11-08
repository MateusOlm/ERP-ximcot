import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";

export class InMemoryPermissionMethodDb implements PermissionMethodGateway {
  private constructor(public readonly items: PermissionMethod[]) {}

  public static create(items: PermissionMethod[] = []) {
    return new InMemoryPermissionMethodDb([...items]);
  }

  async save(entity: PermissionMethod): Promise<PermissionMethod> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: PermissionMethod): Promise<PermissionMethod> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<PermissionMethod[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<PermissionMethod> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
