import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { CreatePartnerTypeUsecase } from "@/usecases/partner-type-usecases/create-partner-type.usecase";
import { findPartnerTypeByIdUsecase } from "@/usecases/partner-type-usecases/find-partner-type-by-id.usecase";
import { ListPartnerTypeUsecase } from "@/usecases/partner-type-usecases/list-partner-type.usecase";
import { UpdatePartnerTypeUsecase } from "@/usecases/partner-type-usecases/update-partner-type.usecase";

class InMemoryPartnerTypeGateway implements PartnerTypeGateway {
  constructor(public readonly items: PartnerType[] = []) {}
  async save(item: PartnerType) {
    this.items.push(item);
    return item;
  }
  async update(item: PartnerType) {
    const index = this.items.findIndex(({ id }) => id === item.id);
    if (index >= 0) this.items[index] = item;
    return item;
  }
  async list() {
    return [...this.items];
  }
  async findById(id: string) {
    return this.items.find((item) => item.id === id)!;
  }
  async findByName(name: string) {
    return this.items.find((item) => item.name === name)!;
  }
}

describe("partner type use cases", () => {
  let database: InMemoryPartnerTypeGateway;

  beforeEach(() => {
    database = new InMemoryPartnerTypeGateway();
  });

  it("creates a unique partner type", async () => {
    const output = await CreatePartnerTypeUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ name: "CLIENT" });
    expect(output).toMatchObject({ name: "CLIENT" });
    expect(database.items).toHaveLength(1);
  });

  it("rejects a duplicated name", async () => {
    database.items.push(PartnerType.create("type-1", "CLIENT"));
    await expect(
      CreatePartnerTypeUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({ name: "CLIENT" }),
    ).rejects.toBeInstanceOf(ResourceAlreadyExistError);
  });

  it("finds and lists partner types", async () => {
    const type = PartnerType.create("type-1", "CLIENT");
    database.items.push(type);
    await expect(
      findPartnerTypeByIdUsecase
        .create(database, allowAllPermissionGateway)
        .execute({ id: type.id }),
    ).resolves.toEqual({ id: type.id, name: "CLIENT" });
    const listed = await ListPartnerTypeUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();
    expect(listed.partnerTypes).toEqual([{ id: type.id, name: "CLIENT" }]);
  });

  it("updates an existing partner type without duplicating it", async () => {
    const type = PartnerType.create("type-1", "CLIENT");
    database.items.push(type);
    const output = await UpdatePartnerTypeUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({ id: type.id, name: "CUSTOMER" });
    expect(output).toEqual({ id: type.id, name: "CUSTOMER" });
    expect(database.items).toHaveLength(1);
  });
});
