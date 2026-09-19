import { describe, expect, it } from "vitest";
import { CreateClientUsecase } from "@/usecases/client-usecases/create-client.usecase";
import { FindClientByIdUsecase } from "@/usecases/client-usecases/find-client-by-id.usecase";
import { InMemoryClientDb } from "./in-memory-client-db";

describe("find client usecase test", () => {
  it("should find a client", async () => {
    const database = InMemoryClientDb.create();
    await CreateClientUsecase.create(database).execute({ name: "Cliente A", companyName: "Ximcot", document: "12345678000199", email: null, telefone: null, cepCode: "50000000", street: "Rua do Sol", homeNumber: "10", state: "PE", city: "Recife", neighborhood: "Centro", addressComplementInfo: null, additionalAddressInfo: null });

    const output = await FindClientByIdUsecase.create(database).execute({ id: database.items[0].id });

    expect(output).toMatchObject({ name: "Cliente A", document: "12345678000199", isEnable: true });
  });
});
