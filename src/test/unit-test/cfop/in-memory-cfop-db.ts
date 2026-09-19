import { Cfop } from "@/domain/entities/cfop/cfop";
import { CfopGateway } from "@/domain/entities/cfop/cfop.gateway";

export class InMemoryCfopDb implements CfopGateway {
  private constructor(public readonly items: Cfop[]) {}

  public static create(items: Cfop[] = []) {
    return new InMemoryCfopDb([...items]);
  }

  async save(entity: Cfop): Promise<Cfop> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Cfop): Promise<Cfop> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Cfop[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Cfop> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
