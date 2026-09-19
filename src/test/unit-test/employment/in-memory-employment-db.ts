import { Employment } from "@/domain/entities/employment/employment";
import { EmploymentGateway } from "@/domain/entities/employment/employment.gateway";

export class InMemoryEmploymentDb implements EmploymentGateway {
  private constructor(public readonly items: Employment[]) {}

  public static create(items: Employment[] = []) {
    return new InMemoryEmploymentDb([...items]);
  }

  async save(entity: Employment): Promise<Employment> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Employment): Promise<Employment> {
    const keys = ["userForeignId","companyForeignId"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Employment[]> {
    return filter === undefined
      ? [...this.items]
      : this.items.filter((item) => (item as any)["userForeignId"] === filter);
  }

  async findById(...values: string[]): Promise<Employment> {
    const keys = ["userForeignId","companyForeignId"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
