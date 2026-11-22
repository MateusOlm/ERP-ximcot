import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { describe, expect, it } from "vitest";
import { CreateCompanyUsecase } from "@/usecases/company-usecases/create-company.usecase";
import { UpdateCompanyUsecase } from "@/usecases/company-usecases/update-company.usecase";
import { InMemoryCompanyDb } from "./in-memory-company-db";

describe("update company usecase test", () => {
  it("should update an existing company", async () => {
    const database = InMemoryCompanyDb.create();
    await CreateCompanyUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ name: "Ximcot", root: "12345678000199" });

    const output = await UpdateCompanyUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      id: database.items[0].id,
      name: "Ximcot ERP",
      root: "12345678000199",
    });

    expect(output).toMatchObject({ name: "Ximcot ERP" });
  });
});
