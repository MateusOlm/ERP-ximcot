import { Manufactor } from "@/domain/entities/manufactor/manufactor";
import { ManufactorGateway } from "@/domain/entities/manufactor/manufactor.gateway";

export class InMemoryManufactorDb implements ManufactorGateway {
  private constructor(public readonly items: Manufactor[]) {}

  public static create(items: Manufactor[] = []) {
    return new InMemoryManufactorDb([...items]);
  }

  async save(entity: Manufactor): Promise<Manufactor> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Manufactor): Promise<Manufactor> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Manufactor[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Manufactor> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
