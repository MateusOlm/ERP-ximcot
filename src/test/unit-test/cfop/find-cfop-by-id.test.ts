import { describe, expect, it } from "vitest";
import { CreateCfopUsecase } from "@/usecases/cfop-usecases/create-cfop.usecase";
import { FindCfopByIdUsecase } from "@/usecases/cfop-usecases/find-cfop-by-id.usecase";
import { InMemoryCfopDb } from "./in-memory-cfop-db";

describe("find cfop usecase test", () => {
  it("should find a cfop", async () => {
    const database = InMemoryCfopDb.create();
    await CreateCfopUsecase.create(database).execute({ name: "Venda", cfopNumer: "5102" });

    const output = await FindCfopByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ name: "Venda", cfopNumer: "5102" });
  });
});
