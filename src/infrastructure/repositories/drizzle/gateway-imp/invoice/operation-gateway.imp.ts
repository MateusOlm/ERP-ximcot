import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { operationsTable } from "../../schema/operation.schema";

type QueryProps = typeof operationsTable.$inferSelect;

export class OperationRepositoryDrizzle implements OperationGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new OperationRepositoryDrizzle(drizzle); }
  async save(entity: Operation): Promise<Operation> {
    await this.drizzle.insert(operationsTable).values({ id: entity.id, name: entity.name, isInput: entity.isInput });
    return entity;
  }
  async update(entity: Operation): Promise<Operation> {
    await this.drizzle.update(operationsTable).set({ name: entity.name, isInput: entity.isInput }).where(eq(operationsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<Operation[]> {
    const query = await this.drizzle.query.operationsTable.findMany({});
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<Operation> {
    const query = await this.drizzle.query.operationsTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): Operation {
    if (!query) return query as never;
    return Operation.create(query.id, query.name, query.isInput);
  }
}
