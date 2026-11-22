import { Client } from "@/domain/entities/partner-module/partner/client/client";
import { Manufactor } from "@/domain/entities/partner-module/partner/manufactor/manufactor";
import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { Transporter } from "@/domain/entities/partner-module/partner/transporter/transporter";
import { partnerItemsTable } from "../../schema/partner-item.schema";
import { partnersTable } from "../../schema/partner.schema";
import { partnerTypesTable } from "../../schema/partner-type.schema";

export type PartnerQueryProps = typeof partnersTable.$inferSelect & {
  partnerItems: (typeof partnerItemsTable.$inferSelect & {
    partnerType: typeof partnerTypesTable.$inferSelect | null;
  })[];
};

export function hasPartnerType(query: PartnerQueryProps, type: string): boolean {
  return query.partnerItems.some((item) => item.isEnable && item.partnerType?.name === type);
}

function createPartnerItems(query: PartnerQueryProps): PartnerItem[] {
  return query.partnerItems.flatMap((item) => {
    if (!item.partnerType) return [];
    return [
      PartnerItem.create(
        item.id,
        item.partnerForeignId,
        PartnerType.create(item.partnerType.id, item.partnerType.name),
				item.isEnable,
      ),
    ];
  });
}

function createArguments(query: PartnerQueryProps) {
  return [
    query.id,
    query.name,
    query.companyName,
    query.document,
    query.email,
    query.telephone,
    query.cepCode,
    query.street,
    query.homeNumber,
    query.state,
    query.city,
    query.neighborhood,
    query.addressComplementInfo,
    query.additionalAddressInfo,
    query.isEnable,
    createPartnerItems(query),
  ] as const;
}

export function mapPartner(query: PartnerQueryProps): Partner {
  return Partner.create(...createArguments(query));
}

export function mapClient(query: PartnerQueryProps): Client {
  return Client.create(...createArguments(query));
}

export function mapManufactor(query: PartnerQueryProps): Manufactor {
  return Manufactor.create(...createArguments(query));
}

export function mapTransporter(query: PartnerQueryProps): Transporter {
  return Transporter.create(...createArguments(query));
}
