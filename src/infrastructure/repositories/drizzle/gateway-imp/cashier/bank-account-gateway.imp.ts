import { BankAccount } from "@/domain/entities/cashier-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/cashier-module/bank-account/bank-account.gateway";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { bankAccountsTable } from "../../schema/bank-account.schema";
import { branchesTable } from "../../schema/branch.schema";
import { companiesTable } from "../../schema/company.schema";

type QueryProps = typeof bankAccountsTable.$inferSelect & {
  branch: (typeof branchesTable.$inferSelect & {
    company: typeof companiesTable.$inferSelect | null;
  }) | null;
};

export class BankAccountRepositoryDrizzle implements BankAccountGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new BankAccountRepositoryDrizzle(drizzle);
  }

  async save(bankAccount: BankAccount): Promise<BankAccount> {
    await this.drizzle.insert(bankAccountsTable).values({
      id: bankAccount.id,
      bank: bankAccount.bank,
      branchForeignId: bankAccount.branch.id,
    });
    return bankAccount;
  }

  async update(bankAccount: BankAccount): Promise<BankAccount> {
    await this.drizzle
      .update(bankAccountsTable)
      .set({ bank: bankAccount.bank, branchForeignId: bankAccount.branch.id })
      .where(eq(bankAccountsTable.id, bankAccount.id));
    return bankAccount;
  }

  async list(branchForeignId: string): Promise<BankAccount[]> {
    const query = await this.drizzle.query.bankAccountsTable.findMany({
      where: { branchForeignId },
      with: { branch: { with: { company: true } } },
    });
    return query.map((bankAccount) => this.presentOutput(bankAccount));
  }

  async findById(id: string, branchForeignId: string): Promise<BankAccount> {
    const query = await this.drizzle.query.bankAccountsTable.findFirst({
      where: { id, branchForeignId },
      with: { branch: { with: { company: true } } },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): BankAccount {
    if (!query || !query.branch || !query.branch.company) return undefined as never;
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
    return BankAccount.create(query.id, query.bank, branch);
  }
}
