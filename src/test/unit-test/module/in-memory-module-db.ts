import { Module } from "@/domain/entities/access-module/module/module";
import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";

export class InMemoryModuleDb implements ModuleGateway {
  private constructor(public readonly items: Module[]) {}

  public static create(items: Module[] = []) {
    return new InMemoryModuleDb([...items]);
  }

  async save(entity: Module): Promise<Module> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Module): Promise<Module> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Module[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Module> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
