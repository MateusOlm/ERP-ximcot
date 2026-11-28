import { listPagination, searchPattern } from "../../list-pagination";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway, PaymentListFilters } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { paymentsTable } from "../../schema/payment.schema";
import { mapPayment, PaymentQueryProps } from "./cashier-mapper";

type QueryProps = PaymentQueryProps;

const paymentWith = {
  paymentItems: { with: { paymentMethod: true } },
  bankAccount: { with: { branch: { with: { company: true } } } },
  branch: { with: { company: true } },
} as const;

export class PaymentRepositoryDrizzle implements PaymentGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new PaymentRepositoryDrizzle(drizzle); }
  async save(entity: Payment): Promise<Payment> {
    await this.drizzle.insert(paymentsTable).values({
      id: entity.id,
      totalValue: entity.totalValue,
      cashierSessionForeignId: entity.cashierSessionForeignId,
      invoiceForeignId: entity.invoiceForeignId,
      bankAccountForeignId: entity.bankAccount.id,
      branchForeignId: entity.branch.id,
    });
    return entity;
  }
  async update(entity: Payment): Promise<Payment> {
    await this.drizzle.update(paymentsTable).set({
      totalValue: entity.totalValue,
      cashierSessionForeignId: entity.cashierSessionForeignId,
      invoiceForeignId: entity.invoiceForeignId,
      bankAccountForeignId: entity.bankAccount.id,
      branchForeignId: entity.branch.id,
    }).where(eq(paymentsTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string, filters: PaymentListFilters = {}): Promise<Payment[]> {
    const query = await this.drizzle.query.paymentsTable.findMany({
      ...listPagination(filters),
      orderBy: { id: "asc" },
      where: {
        branchForeignId,
        ...(filters.invoiceForeignId !== undefined ? { invoiceForeignId: filters.invoiceForeignId } : {}),
        ...(filters.bankAccountForeignId !== undefined ? { bankAccountForeignId: filters.bankAccountForeignId } : {}),
        ...(filters.cashierSessionForeignId !== undefined ? { cashierSessionForeignId: filters.cashierSessionForeignId } : {}),
        ...(filters.search ? { bankAccount: { bank: { ilike: searchPattern(filters.search) } } } : {}),
        ...(filters.isPaid !== undefined || filters.dateFrom || filters.dateTo ? { paymentItems: {
          ...(filters.isPaid !== undefined ? { isPaid: filters.isPaid } : {}),
          ...(filters.dateFrom || filters.dateTo ? { paymentDate: { ...(filters.dateFrom ? { gte: filters.dateFrom } : {}), ...(filters.dateTo ? { lte: filters.dateTo } : {}) } } : {}),
        } } : {}),
      },
      with: paymentWith,
    });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<Payment> {
    const query = await this.drizzle.query.paymentsTable.findFirst({ where: { id }, with: paymentWith });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): Payment {
    if (!query) return query as never;
    return mapPayment(query);
  }
}
