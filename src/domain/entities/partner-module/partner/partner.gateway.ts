import { ListQuery } from "@/domain/list-query";
import { Partner } from "@/domain/entities/partner-module/partner/partner";

export type PartnerListFilters = ListQuery & {
  name?: string;
  document?: string;
  isEnable?: boolean;
  partnerTypeForeignId?: string;
};

export interface PartnerGateway {
  save(partner: Partner): Promise<Partner>;
  update(partner: Partner): Promise<Partner>;
  list(filters?: PartnerListFilters): Promise<Partner[]>;
  findById(id: string): Promise<Partner>;
  findByDocument(document: string): Promise<Partner>;
}
