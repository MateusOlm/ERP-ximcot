import { describe, expect, it } from "vitest";
import { CreateCompanyUsecase } from "@/usecases/company-usecases/create-company.usecase";
import { FindCompanyByIdUsecase } from "@/usecases/company-usecases/find-company-by-id.usecase";
import { InMemoryCompanyDb } from "./in-memory-company-db";

describe("find company usecase test", () => {
  it("should find a company", async () => {
    const database = InMemoryCompanyDb.create();
    await CreateCompanyUsecase.create(database).execute({ name: "Ximcot", root: "12345678000199" });

    const output = await FindCompanyByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ name: "Ximcot", root: "12345678000199" });
  });
});
