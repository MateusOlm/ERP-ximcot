import { Company } from "@/domain/entities/company-module/company/company";
import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { companiesTable } from "../../schema/company.schema";

type QueryProps = typeof companiesTable.$inferSelect;

export class CompanyRepositoryDrizzle implements CompanyGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new CompanyRepositoryDrizzle(drizzle);
  }

  async save(company: Company): Promise<Company> {
    await this.drizzle.insert(companiesTable).values({
      id: company.id,
      name: company.name,
      root: company.root,
    });
    return company;
  }

  async update(company: Company): Promise<Company> {
    await this.drizzle
      .update(companiesTable)
      .set({ name: company.name, root: company.root })
      .where(eq(companiesTable.id, company.id));
    return company;
  }

  async list(): Promise<Company[]> {
    const query = await this.drizzle.query.companiesTable.findMany({});
    return query.map((company) => this.presentOutput(company));
  }

  async findById(id: string): Promise<Company> {
    const query = await this.drizzle.query.companiesTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }

  async findByRoot(root: string): Promise<Company> {
    const query = await this.drizzle.query.companiesTable.findFirst({ where: { root } });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Company {
    if (!query) return query as never;
    return Company.create(query.id, query.name, query.root);
  }
}
