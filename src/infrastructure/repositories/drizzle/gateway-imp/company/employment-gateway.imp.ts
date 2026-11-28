import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { and, eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { branchesTable } from "../../schema/branch.schema";
import { companiesTable } from "../../schema/company.schema";
import { employmentsTable } from "../../schema/employment.schema";

type QueryProps = typeof employmentsTable.$inferSelect & {
  branch:
    | (typeof branchesTable.$inferSelect & {
        company: typeof companiesTable.$inferSelect | null;
      })
    | null;
};

export class EmploymentRepositoryDrizzle implements EmploymentGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new EmploymentRepositoryDrizzle(drizzle);
  }

  async save(employment: Employment): Promise<Employment> {
    await this.drizzle.insert(employmentsTable).values({
      userForeignId: employment.userForeignId,
      branchForeignId: employment.branchForeignId,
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
          eq(employmentsTable.branchForeignId, employment.branchForeignId),
        ),
      );
    return employment;
  }

  async list(username: string): Promise<Employment[]> {
    const user = await this.drizzle.query.usersTable.findFirst({ where: { username } });
    if (!user) return [];

    const query = await this.drizzle.query.employmentsTable.findMany({
      where: { userForeignId: user.id },
      with: { branch: { with: { company: true } } },
    });
    return query.map((employment) => this.presentOutput(employment));
  }

  async findByUserForeignIdAndBranchForeignId(
    userForeignId: string,
    branchForeignId: string,
  ): Promise<Employment> {
    const query = await this.drizzle.query.employmentsTable.findFirst({
      where: { userForeignId, branchForeignId },
      with: { branch: { with: { company: true } } },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Employment {
    if (!query?.branch?.company) return undefined as never;
    const company = Company.create(
      query.branch.company.id,
      query.branch.company.name,
      query.branch.company.root,
    );
    const branch = Branch.create(
      query.branch.id,
      query.branch.name,
      query.branch.branchOrder,
      company,
      query.branch.document,
    );
    return Employment.create(query.userForeignId, query.isEnable, branch);
  }
}
