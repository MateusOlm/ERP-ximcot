import { User } from "@/domain/entities/access-module/user/user";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { BranchTokenUsecase } from "@/usecases/auth-usecases/branch-token.usecase";
import { describe, expect, it, vi } from "vitest";

const company = Company.create("company-1", "Ximcot", "12345678");
const branch = Branch.create("branch-1", "Matriz", "1", company);

function makeUser(employments: Employment[]) {
  return User.create(
    "user-1",
    "maria",
    "123",
    "maria@test.dev",
    "81999999999",
    "secret",
    [],
    employments,
  );
}

function makeUsecase(user: User | undefined, selectedBranch: Branch | undefined) {
  const branchGateway = {
    findById: vi.fn().mockResolvedValue(selectedBranch),
  };
  const userGateway = {
    findByUsername: vi.fn().mockResolvedValue(user),
  };

  return BranchTokenUsecase.create(branchGateway as never, userGateway as never);
}

describe("branch token use case", () => {
  it("authorizes an enabled employment by branch id", async () => {
    const employmentBranch = Branch.create("branch-1", "Matriz", "1", company);
    const user = makeUser([Employment.create("user-1", true, employmentBranch)]);

    await expect(
      makeUsecase(user, branch).execute({ id: branch.id, username: user.username }),
    ).resolves.toEqual({
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      companyForeignId: company.id,
      companyName: company.name,
    });
  });

  it("denies an employment that is disabled", async () => {
    const user = makeUser([Employment.create("user-1", false, branch)]);

    await expect(
      makeUsecase(user, branch).execute({ id: branch.id, username: user.username }),
    ).rejects.toBeInstanceOf(PermissionDenied);
  });

  it("denies access when the user has no employment for the branch", async () => {
    const otherBranch = Branch.create("branch-2", "Outra", "2", company);
    const user = makeUser([Employment.create("user-1", true, otherBranch)]);

    await expect(
      makeUsecase(user, branch).execute({ id: branch.id, username: user.username }),
    ).rejects.toBeInstanceOf(PermissionDenied);
  });

  it("reports a missing user or branch", async () => {
    const user = makeUser([]);

    await expect(
      makeUsecase(undefined, branch).execute({
        id: branch.id,
        username: user.username,
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
    await expect(
      makeUsecase(user, undefined).execute({
        id: branch.id,
        username: user.username,
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
