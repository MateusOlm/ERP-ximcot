import { Company } from "@/domain/entities/company-module/company/company";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { and, eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { companiesTable } from "../../schema/company.schema";
import { employmentsTable } from "../../schema/employment.schema";

type QueryProps = typeof employmentsTable.$inferSelect & {
  company: typeof companiesTable.$inferSelect | null;
};

export class EmploymentRepositoryDrizzle implements EmploymentGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new EmploymentRepositoryDrizzle(drizzle);
  }

  async save(employment: Employment): Promise<Employment> {
    await this.drizzle.insert(employmentsTable).values({
      userForeignId: employment.userForeignId,
      companyForeignId: employment.companyForeignId,
      isEnable: employment.isEnable,
    });
    return employment;
  }

  async update(employment: Employment): Promise<Employment> {
    await this.drizzle
      .update(employmentsTable)
      .set({ isEnable: employment.isEnable })
      .where(
        and(
          eq(employmentsTable.userForeignId, employment.userForeignId),
          eq(employmentsTable.companyForeignId, employment.companyForeignId),
        ),
      );
    return employment;
  }

  async list(username: string): Promise<Employment[]> {
    const user = await this.drizzle.query.usersTable.findFirst({ where: { username } });
    if (!user) return [];

    const query = await this.drizzle.query.employmentsTable.findMany({
      where: { userForeignId: user.id },
      with: { company: true },
    });
    return query.map((employment) => this.presentOutput(employment));
  }

  async findByUserForeignIdAndCompanyForeignId(
    userForeignId: string,
    companyForeignId: string,
  ): Promise<Employment> {
    const query = await this.drizzle.query.employmentsTable.findFirst({
      where: { userForeignId, companyForeignId },
      with: { company: true },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Employment {
    if (!query || !query.company) return undefined as never;
    const company = Company.create(query.company.id, query.company.name, query.company.root);
    return Employment.create(query.userForeignId, query.isEnable, company);
  }
}
