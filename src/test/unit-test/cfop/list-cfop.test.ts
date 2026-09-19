import { describe, expect, it } from "vitest";
import { CreateCfopUsecase } from "@/usecases/cfop-usecases/create-cfop.usecase";
import { ListCfopUsecase } from "@/usecases/cfop-usecases/list-cfop.usecase";
import { InMemoryCfopDb } from "./in-memory-cfop-db";

describe("list cfop usecase test", () => {
  it("should return a cfop list", async () => {
    const database = InMemoryCfopDb.create();
    await CreateCfopUsecase.create(database).execute({ name: "Venda", cfopNumer: "5102" });

    const output = await ListCfopUsecase.create(database).execute();

    expect(output.cfops).toHaveLength(1);
    expect(output.cfops[0]).toMatchObject({ name: "Venda", cfopNumer: "5102" });
  });
});
