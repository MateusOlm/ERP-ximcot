import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";
import { TransactionMethodGateway } from "@/domain/entities/cashier-module/transaction-method/transaction-method.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { transactionMethodsTable } from "../../schema/transaction-method.schema";

type QueryProps = typeof transactionMethodsTable.$inferSelect;

export class TransactionMethodRepositoryDrizzle implements TransactionMethodGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new TransactionMethodRepositoryDrizzle(drizzle); }
  async save(entity: TransactionMethod): Promise<TransactionMethod> {
    await this.drizzle.insert(transactionMethodsTable).values({
      id: entity.id, name: entity.name, isIncome: entity.isIncome, isNegative: entity.isNegative,
    });
    return entity;
  }
  async update(entity: TransactionMethod): Promise<TransactionMethod> {
    await this.drizzle.update(transactionMethodsTable).set({
      name: entity.name, isIncome: entity.isIncome, isNegative: entity.isNegative,
    }).where(eq(transactionMethodsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<TransactionMethod[]> {
    const query = await this.drizzle.query.transactionMethodsTable.findMany({});
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<TransactionMethod> {
    const query = await this.drizzle.query.transactionMethodsTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): TransactionMethod {
    if (!query) return query as never;
    return TransactionMethod.create(query.id, query.name, query.isIncome, query.isNegative);
  }
}
