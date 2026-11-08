import { Employment } from "@/domain/entities/company-module/employment/employment";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";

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

  async findByUserForeignIdAndCompanyForeignId(
    userForeignId: string,
    companyForeignId: string,
  ): Promise<Employment> {
    return this.items.find(
      (item) =>
        item.userForeignId === userForeignId &&
        (item as any).companyForeignId === companyForeignId,
    )!;
  }
}
