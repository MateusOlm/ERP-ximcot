import { listPagination, searchPattern } from "../../list-pagination";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { CashierSessionGateway, CashierSessionListFilters } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { cashierSessionsTable } from "../../schema/cashier-session.schema";
import { CashierSessionQueryProps, mapCashierSession } from "./cashier-mapper";

type QueryProps = CashierSessionQueryProps;

const cashierSessionWith = {
  branch: { with: { company: true } },
  user: {
    with: {
      permissions: { with: { module: true, permissionMethod: true } },
      employments: { with: { branch: { with: { company: true } } } },
    },
  },
  cashierTransactions: { with: { transactionType: true } },
  payments: {
    with: {
      paymentItems: { with: { paymentMethod: true } },
      bankAccount: { with: { branch: { with: { company: true } } } },
      branch: { with: { company: true } },
    },
  },
} as const;

export class CashierSessionRepositoryDrizzle implements CashierSessionGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new CashierSessionRepositoryDrizzle(drizzle); }
  async save(entity: CashierSession): Promise<CashierSession> {
    await this.drizzle.insert(cashierSessionsTable).values({
      id: entity.id,
      openInstant: entity.openInstant,
      closeInstant: entity.closeInstant,
      money: entity.money,
      branchForeignId: entity.branch.id,
      userForeignId: entity.user.id,
    });
    return entity;
  }
  async update(entity: CashierSession): Promise<CashierSession> {
    await this.drizzle.update(cashierSessionsTable).set({
      openInstant: entity.openInstant,
      closeInstant: entity.closeInstant,
      money: entity.money,
      branchForeignId: entity.branch.id,
      userForeignId: entity.user.id,
    }).where(eq(cashierSessionsTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string, filters: CashierSessionListFilters = {}): Promise<CashierSession[]> {
    const query = await this.drizzle.query.cashierSessionsTable.findMany({
      ...listPagination(filters),
      orderBy: { id: "asc" },
      where: {
        branchForeignId,
        ...(filters.isOpen !== undefined ? { closeInstant: filters.isOpen ? { isNull: true as const } : { isNotNull: true as const } } : {}),
        ...(filters.dateFrom || filters.dateTo ? { openInstant: { ...(filters.dateFrom ? { gte: filters.dateFrom } : {}), ...(filters.dateTo ? { lte: filters.dateTo } : {}) } } : {}),
        ...(filters.search ? { user: { username: { ilike: searchPattern(filters.search) } } } : {}),
      },
      with: cashierSessionWith,
    });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string, branchForeignId: string, userForeignId?: string): Promise<CashierSession> {
    const query = await this.drizzle.query.cashierSessionsTable.findFirst({ where: { id, branchForeignId, ...(userForeignId ? { userForeignId } : {}) }, with: cashierSessionWith });
    return this.presentOutput(query);
  }
  async findLastCashierByUsername(username: string, branchForeignId: string): Promise<CashierSession> {
    const user = await this.drizzle.query.usersTable.findFirst({ where: { username } });
    if (!user) return undefined as never;
    const query = await this.drizzle.query.cashierSessionsTable.findMany({ where: { userForeignId: user.id, branchForeignId }, with: cashierSessionWith });
    const last = query.sort((left, right) => right.openInstant.localeCompare(left.openInstant))[0];
    return this.presentOutput(last);
  }
  private presentOutput(query: QueryProps | undefined): CashierSession {
    if (!query) return query as never;
    return mapCashierSession(query);
  }
}
