import { Module } from "@/domain/entities/access-module/module/module";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { and, eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { modulesTable } from "../../schema/module.schema";
import { permissionMethodsTable } from "../../schema/permission-method.schema";
import { permissionsTable } from "../../schema/permission.schema";
import { usersTable } from "../../schema/user.schema";

type QueryProps = typeof permissionsTable.$inferSelect & {
  module: typeof modulesTable.$inferSelect | null;
  permissionMethod: typeof permissionMethodsTable.$inferSelect | null;
};

export class PermissionRepositoryDrizzle implements PermissionGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new PermissionRepositoryDrizzle(drizzle);
  }

  async save(permission: Permission): Promise<Permission> {
    await this.drizzle.insert(permissionsTable).values({
      userForeignId: permission.userForeignId,
      moduleForeignId: permission.module.id,
      permissionMethodForeignId: permission.permissionMethod.id,
      isEnable: permission.isEnable,
    });
    return permission;
  }

  async update(permission: Permission): Promise<Permission> {
    await this.drizzle
      .update(permissionsTable)
      .set({ isEnable: permission.isEnable })
      .where(
        and(
          eq(permissionsTable.userForeignId, permission.userForeignId),
          eq(permissionsTable.moduleForeignId, permission.module.id),
          eq(
            permissionsTable.permissionMethodForeignId,
            permission.permissionMethod.id,
          ),
        ),
      );
    return permission;
  }

  async list(): Promise<Permission[]> {
    const query = await this.drizzle.query.permissionsTable.findMany({
      with: { module: true, permissionMethod: true },
    });
    return query.map((permission) => this.presentOutput(permission));
  }

  async findByForeignIds(
    userForeignId: string,
    moduleForeignId: string,
    permissionMethodForeignId: string,
  ): Promise<Permission> {
    const query = await this.drizzle.query.permissionsTable.findFirst({
      where: { userForeignId, moduleForeignId, permissionMethodForeignId },
      with: { module: true, permissionMethod: true },
    });
    return this.presentOutput(query);
  }

  async canAccessModule(
    username: string,
    moduleName: string,
    permissionMethodName: string,
  ): Promise<boolean> {
    const query = await this.drizzle
      .select({ isEnable: permissionsTable.isEnable })
      .from(permissionsTable)
      .innerJoin(usersTable, eq(permissionsTable.userForeignId, usersTable.id))
      .innerJoin(
        modulesTable,
        eq(permissionsTable.moduleForeignId, modulesTable.id),
      )
      .innerJoin(
        permissionMethodsTable,
        eq(
          permissionsTable.permissionMethodForeignId,
          permissionMethodsTable.id,
        ),
      )
      .where(
        and(
          eq(usersTable.username, username),
          eq(modulesTable.applicationModule, moduleName),
          eq(permissionMethodsTable.method, permissionMethodName),
          eq(permissionsTable.isEnable, true),
        ),
      )
      .limit(1);

    return query.length > 0;
  }

  private presentOutput(query: QueryProps | undefined): Permission {
    if (!query || !query.module || !query.permissionMethod) return undefined as never;

    return Permission.create(
      query.userForeignId,
      query.isEnable,
      Module.create(query.module.id, query.module.applicationModule),
      PermissionMethod.create(query.permissionMethod.id, query.permissionMethod.method),
    );
  }
}
