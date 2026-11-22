import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCompanyUsecase } from "@/usecases/company-usecases/create-company.usecase";
import { ListCompanyUsecase } from "@/usecases/company-usecases/list-company.usecase";
import { InMemoryCompanyDb } from "./in-memory-company-db";

describe("list company usecase test", () => {
  it("should return a company list", async () => {
    const database = InMemoryCompanyDb.create();
    await CreateCompanyUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ name: "Ximcot", root: "12345678000199" });

    const output = await ListCompanyUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();

    expect(output.companies).toHaveLength(1);
    expect(output.companies[0]).toMatchObject({
      name: "Ximcot",
      root: "12345678000199",
    });
  });
});
