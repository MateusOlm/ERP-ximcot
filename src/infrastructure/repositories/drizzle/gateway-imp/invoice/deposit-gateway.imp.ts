import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { depositsTable } from "../../schema/deposit.schema";
import { DepositQueryProps, mapDeposit } from "./invoice-mapper";

type QueryProps = DepositQueryProps;
const depositWith = { branch: { with: { company: true } } } as const;

export class DepositRepositoryDrizzle implements DepositGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new DepositRepositoryDrizzle(drizzle); }
  async save(entity: Deposit): Promise<Deposit> {
    await this.drizzle.insert(depositsTable).values({ id: entity.id, name: entity.name, branchForeignId: entity.branch.id });
    return entity;
  }
  async update(entity: Deposit): Promise<Deposit> {
    await this.drizzle.update(depositsTable).set({ name: entity.name, branchForeignId: entity.branch.id }).where(eq(depositsTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string): Promise<Deposit[]> {
    const query = await this.drizzle.query.depositsTable.findMany({ where: { branchForeignId }, with: depositWith });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string, branchForeignId?: string): Promise<Deposit> {
    const where = branchForeignId ? { id, branchForeignId } : { id };
    const query = await this.drizzle.query.depositsTable.findFirst({ where, with: depositWith });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): Deposit {
    if (!query) return query as never;
    return mapDeposit(query);
  }
}
