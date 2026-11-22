import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCompanyUsecase } from "@/usecases/company-usecases/create-company.usecase";
import { InMemoryCompanyDb } from "./in-memory-company-db";

describe("create company usecase test", () => {
  it("should create a new company", async () => {
    const database = InMemoryCompanyDb.create();
    const output = await CreateCompanyUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ name: "Ximcot", root: "12345678000199" });

    expect(output).toMatchObject({ name: "Ximcot", root: "12345678000199" });
    expect(database.items).toHaveLength(1);
  });
});
