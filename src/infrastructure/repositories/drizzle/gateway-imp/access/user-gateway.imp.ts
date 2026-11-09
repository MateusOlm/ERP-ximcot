import { Module } from "@/domain/entities/access-module/module/module";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { User } from "@/domain/entities/access-module/user/user";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Company } from "@/domain/entities/company-module/company/company";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { companiesTable } from "../../schema/company.schema";
import { employmentsTable } from "../../schema/employment.schema";
import { modulesTable } from "../../schema/module.schema";
import { permissionMethodsTable } from "../../schema/permission-method.schema";
import { permissionsTable } from "../../schema/permission.schema";
import { usersTable } from "../../schema/user.schema";

type PermissionQueryProps = typeof permissionsTable.$inferSelect & {
  module: typeof modulesTable.$inferSelect | null;
  permissionMethod: typeof permissionMethodsTable.$inferSelect | null;
};

type EmploymentQueryProps = typeof employmentsTable.$inferSelect & {
  company: typeof companiesTable.$inferSelect | null;
};

type QueryProps = typeof usersTable.$inferSelect & {
  permissions: PermissionQueryProps[];
  employments: EmploymentQueryProps[];
};

export class UserRepositoryDrizzle implements UserGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new UserRepositoryDrizzle(drizzle);
  }

  async save(user: User): Promise<User> {
    await this.drizzle.insert(usersTable).values({
      id: user.id,
      username: user.username,
      document: user.document,
      email: user.email,
      telephone: user.telephone,
      password: user.password,
    });
    return user;
  }

  async update(user: User): Promise<User> {
    await this.drizzle
      .update(usersTable)
      .set({
        username: user.username,
        document: user.document,
        email: user.email,
        telephone: user.telephone,
        password: user.password,
      })
      .where(eq(usersTable.id, user.id));
    return user;
  }

  async list(): Promise<User[]> {
    const query = await this.drizzle.query.usersTable.findMany({
      with: {
        permissions: { with: { module: true, permissionMethod: true } },
        employments: { with: { company: true } },
      },
    });
    return query.map((user) => this.presentOutput(user));
  }

  async findByUsername(username: string): Promise<User> {
    const query = await this.drizzle.query.usersTable.findFirst({
      where: { username },
      with: {
        permissions: { with: { module: true, permissionMethod: true } },
        employments: { with: { company: true } },
      },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): User {
    if (!query) return query as never;

    const permissions = query.permissions.flatMap((permission) => {
      if (!permission.module || !permission.permissionMethod) return [];
      return [
        Permission.create(
          permission.userForeignId,
          permission.isEnable,
          Module.create(permission.module.id, permission.module.applicationModule),
          PermissionMethod.create(
            permission.permissionMethod.id,
            permission.permissionMethod.method,
          ),
        ),
      ];
    });

    const employments = query.employments.flatMap((employment) => {
      if (!employment.company) return [];
      const company = Company.create(
        employment.company.id,
        employment.company.name,
        employment.company.root,
      );
      return [Employment.create(employment.userForeignId, employment.isEnable, company)];
    });

    return User.create(
      query.id,
      query.username,
      query.document,
      query.email,
      query.telephone,
      query.password,
      permissions,
      employments,
    );
  }
}
