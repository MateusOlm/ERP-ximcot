import { describe, expect, it } from "vitest";
import { CreateClientUsecase } from "@/usecases/client-usecases/create-client.usecase";
import { UpdateClientUsecase } from "@/usecases/client-usecases/update-client.usecase";
import { InMemoryClientDb } from "./in-memory-client-db";

describe("update client usecase test", () => {
  it("should update an existing client", async () => {
    const database = InMemoryClientDb.create();
    await CreateClientUsecase.create(database).execute({ name: "Cliente A", companyName: "Ximcot", document: "12345678000199", email: null, telefone: null, cepCode: "50000000", street: "Rua do Sol", homeNumber: "10", state: "PE", city: "Recife", neighborhood: "Centro", addressComplementInfo: null, additionalAddressInfo: null });

    const output = await UpdateClientUsecase.create(database).execute({ id: database.items[0].id, name: "Cliente B", companyName: "Ximcot", document: "12345678000199", email: null, telefone: null, cepCode: "50000000", street: "Rua do Sol", homeNumber: "10", state: "PE", city: "Recife", neighborhood: "Centro", addressComplementInfo: null, additionalAddressInfo: null, isEnable: false });

    expect(output).toMatchObject({ name: "Cliente B", isEnable: false });
  });
});
