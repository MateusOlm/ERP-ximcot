import { Company } from "@/domain/entities/company-module/company/company";
import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";

export class InMemoryCompanyDb implements CompanyGateway {
  private constructor(public readonly items: Company[]) {}

  public static create(items: Company[] = []) {
    return new InMemoryCompanyDb([...items]);
  }

  async save(entity: Company): Promise<Company> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Company): Promise<Company> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Company[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Company> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }

  async findByRoot(root: string): Promise<Company> {
    return this.items.find((item) => item.root === root)!;
  }
}
