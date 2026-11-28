import { Branch } from "@/domain/entities/company-module/branch/branch";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Company } from "@/domain/entities/company-module/company/company";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { branchesTable } from "../../schema/branch.schema";
import { companiesTable } from "../../schema/company.schema";

type QueryProps = typeof branchesTable.$inferSelect & {
  company: typeof companiesTable.$inferSelect | null;
};

export class BranchRepositoryDrizzle implements BranchGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new BranchRepositoryDrizzle(drizzle);
  }

  async save(branch: Branch): Promise<Branch> {
    await this.drizzle.insert(branchesTable).values({
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      document: branch.document,
      companyForeignId: branch.companyForeignId,
    });
    return branch;
  }

  async update(branch: Branch): Promise<Branch> {
    await this.drizzle
      .update(branchesTable)
      .set({
        name: branch.name,
        branchOrder: branch.branchOrder,
        document: branch.document,
        companyForeignId: branch.companyForeignId,
      })
      .where(eq(branchesTable.id, branch.id));
    return branch;
  }

  async list(): Promise<Branch[]> {
    const query = await this.drizzle.query.branchesTable.findMany({
      with: { company: true },
    });
    return query.map((branch) => this.presentOutput(branch));
  }

  async findById(id: string): Promise<Branch> {
    const query = await this.drizzle.query.branchesTable.findFirst({
      where: { id },
      with: { company: true },
    });
    return this.presentOutput(query);
  }

  async findByCompanyForeignIdAndBranchOrder(
    companyForeignId: string,
    branchOrder: string,
  ): Promise<Branch> {
    const query = await this.drizzle.query.branchesTable.findFirst({
      where: { companyForeignId, branchOrder },
      with: { company: true },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Branch {
    if (!query || !query.company) return undefined as never;
    const company = Company.create(query.company.id, query.company.name, query.company.root);
    return Branch.create(query.id, query.name, query.branchOrder, company, query.document);
  }
}
