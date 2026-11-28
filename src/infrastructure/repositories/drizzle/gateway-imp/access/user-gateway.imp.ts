import { Module } from "@/domain/entities/access-module/module/module";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { User } from "@/domain/entities/access-module/user/user";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { branchesTable } from "../../schema/branch.schema";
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
  branch:
    | (typeof branchesTable.$inferSelect & {
        company: typeof companiesTable.$inferSelect | null;
      })
    | null;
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
        employments: { with: { branch: { with: { company: true } } } },
      },
    });
    return query.map((user) => this.presentOutput(user));
  }

  async findCredentialsByUsername(username: string): Promise<User> {
    const query = await this.drizzle.query.usersTable.findFirst({
      where: { username },
    });

    if (!query) return query as never;

    return User.create(
      query.id,
      query.username,
      query.document,
      query.email,
      query.telephone,
      query.password,
      [],
      [],
    );
  }

  async findByUsername(username: string): Promise<User> {
    const query = await this.drizzle.query.usersTable.findFirst({
      where: { username },
      with: {
        permissions: { with: { module: true, permissionMethod: true } },
        employments: { with: { branch: { with: { company: true } } } },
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
      if (!employment.branch?.company) return [];
      const company = Company.create(
        employment.branch.company.id,
        employment.branch.company.name,
        employment.branch.company.root,
      );
      const branch = Branch.create(
        employment.branch.id,
        employment.branch.name,
        employment.branch.branchOrder,
        company,
        employment.branch.document,
      );
      return [Employment.create(employment.userForeignId, employment.isEnable, branch)];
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
