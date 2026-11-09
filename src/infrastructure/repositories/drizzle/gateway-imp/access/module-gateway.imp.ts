import { Module } from "@/domain/entities/access-module/module/module";
import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { modulesTable } from "../../schema/module.schema";

type QueryProps = typeof modulesTable.$inferSelect;

export class ModuleRepositoryDrizzle implements ModuleGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new ModuleRepositoryDrizzle(drizzle);
  }

  async save(module: Module): Promise<Module> {
    await this.drizzle.insert(modulesTable).values({
      id: module.id,
      applicationModule: module.applicationModule,
    });
    return module;
  }

  async update(module: Module): Promise<Module> {
    await this.drizzle
      .update(modulesTable)
      .set({ applicationModule: module.applicationModule })
      .where(eq(modulesTable.id, module.id));
    return module;
  }

  async list(): Promise<Module[]> {
    const query = await this.drizzle.query.modulesTable.findMany({});
    return query.map((module) => this.presentOutput(module));
  }

  async findById(id: string): Promise<Module> {
    const query = await this.drizzle.query.modulesTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Module {
    if (!query) return query as never;
    return Module.create(query.id, query.applicationModule);
  }
}
