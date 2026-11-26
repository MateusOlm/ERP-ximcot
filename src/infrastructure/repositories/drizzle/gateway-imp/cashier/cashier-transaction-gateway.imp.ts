import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";
import { CashierTransactionGateway } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { cashierTransactionsTable } from "../../schema/cashier-transaction.schema";
import { CashierTransactionQueryProps, mapCashierTransaction } from "./cashier-mapper";

type QueryProps = CashierTransactionQueryProps;

export class CashierTransactionRepositoryDrizzle implements CashierTransactionGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new CashierTransactionRepositoryDrizzle(drizzle); }
  async save(entity: CashierTransaction, cashierSessionForeignId?: string): Promise<CashierTransaction> {
    await this.drizzle.insert(cashierTransactionsTable).values({
      id: entity.id,
      instant: entity.instant,
      value: entity.value,
      transactionTypeForeignId: entity.transactionTypeForeignId,
      cashierSessionForeignId,
    });
    return entity;
  }
  async update(entity: CashierTransaction): Promise<CashierTransaction> {
    await this.drizzle.update(cashierTransactionsTable).set({
      instant: entity.instant,
      value: entity.value,
      transactionTypeForeignId: entity.transactionTypeForeignId,
    }).where(eq(cashierTransactionsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<CashierTransaction[]> {
    const query = await this.drizzle.query.cashierTransactionsTable.findMany({ with: { transactionType: true } });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<CashierTransaction> {
    const query = await this.drizzle.query.cashierTransactionsTable.findFirst({ where: { id }, with: { transactionType: true } });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): CashierTransaction {
    if (!query) return query as never;
    return mapCashierTransaction(query);
  }
}
