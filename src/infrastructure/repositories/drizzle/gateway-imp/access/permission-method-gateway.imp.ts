import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { permissionMethodsTable } from "../../schema/permission-method.schema";

type QueryProps = typeof permissionMethodsTable.$inferSelect;

export class PermissionMethodRepositoryDrizzle implements PermissionMethodGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new PermissionMethodRepositoryDrizzle(drizzle);
  }

  async save(permissionMethod: PermissionMethod): Promise<PermissionMethod> {
    await this.drizzle.insert(permissionMethodsTable).values({
      id: permissionMethod.id,
      method: permissionMethod.method,
    });
    return permissionMethod;
  }

  async update(permissionMethod: PermissionMethod): Promise<PermissionMethod> {
    await this.drizzle
      .update(permissionMethodsTable)
      .set({ method: permissionMethod.method })
      .where(eq(permissionMethodsTable.id, permissionMethod.id));
    return permissionMethod;
  }

  async list(): Promise<PermissionMethod[]> {
    const query = await this.drizzle.query.permissionMethodsTable.findMany({});
    return query.map((permissionMethod) => this.presentOutput(permissionMethod));
  }

  async findById(id: string): Promise<PermissionMethod> {
    const query = await this.drizzle.query.permissionMethodsTable.findFirst({
      where: { id },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): PermissionMethod {
    if (!query) return query as never;
    return PermissionMethod.create(query.id, query.method);
  }
}
