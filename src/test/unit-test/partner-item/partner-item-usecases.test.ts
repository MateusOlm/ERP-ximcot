import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";
import { PartnerItemGateway } from "@/domain/entities/partner-module/partner-item/partner-item.gateway";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { CreatePartnerItemUsecase } from "@/usecases/partner-item-usecases/create-partner-item.usecase";
import { findPartnerItemByIdUsecase } from "@/usecases/partner-item-usecases/find-partner-item-by-id.usecase";
import { ListPartnerItemUsecase } from "@/usecases/partner-item-usecases/list-partner-item.usecase";
import { UpdatePartnerItemUsecase } from "@/usecases/partner-item-usecases/update-partner-item.usecase";

class InMemoryPartnerItemGateway implements PartnerItemGateway {
  constructor(public readonly items: PartnerItem[] = []) {}
  async save(item: PartnerItem) {
    this.items.push(item);
    return item;
  }
  async update(item: PartnerItem) {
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
}

describe("partner item use cases", () => {
  const clientType = PartnerType.create("type-1", "CLIENT");
  const transporterType = PartnerType.create("type-2", "TRANSPORTER");
  const partnerGateway = { findById: async () => ({ id: "partner-1" }) } as any;
  let database: InMemoryPartnerItemGateway;

  beforeEach(() => {
    database = new InMemoryPartnerItemGateway();
  });

  it("creates a partner classification using the type id", async () => {
    const output = await CreatePartnerItemUsecase.create(
      database,
      { findById: async () => clientType } as any,
      partnerGateway,
      allowAllPermissionGateway,
    ).execute({
      partnerForeignId: "partner-1",
      partnerTypeForeignId: clientType.id,
    });

    expect(output).toMatchObject({
      partnerForeignId: "partner-1",
      partnerType: { id: clientType.id },
    });
    expect(database.items).toHaveLength(1);
  });

  it("rejects creation when the partner type does not exist", async () => {
    await expect(
      CreatePartnerItemUsecase.create(
        database,
        { findById: async () => undefined } as any,
        partnerGateway,
        allowAllPermissionGateway,
      ).execute({
        partnerForeignId: "partner-1",
        partnerTypeForeignId: "missing",
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("finds and lists partner classifications", async () => {
    const item = PartnerItem.create("item-1", "partner-1", clientType);
    database.items.push(item);
    await expect(
      findPartnerItemByIdUsecase
        .create(database, allowAllPermissionGateway)
        .execute({ id: item.id }),
    ).resolves.toMatchObject({ id: item.id, partnerType: { name: "CLIENT" } });
    const listed = await ListPartnerItemUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute();
    expect(listed.partnerItems).toHaveLength(1);
  });

  it("updates a partner classification without duplicating it", async () => {
    const item = PartnerItem.create("item-1", "partner-1", clientType);
    database.items.push(item);
    const output = await UpdatePartnerItemUsecase.create(
      database,
      { findById: async () => transporterType } as any,
      partnerGateway,
      allowAllPermissionGateway,
    ).execute({
      id: item.id,
      partnerForeignId: "partner-1",
      partnerTypeForeignId: transporterType.id,
    });

    expect(output.partnerType.name).toBe("TRANSPORTER");
    expect(database.items).toHaveLength(1);
  });
});
