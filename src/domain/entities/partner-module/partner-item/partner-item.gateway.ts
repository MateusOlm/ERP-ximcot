import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";

export interface PartnerItemGateway {
  save(partnerItem: PartnerItem): Promise<PartnerItem>;
  update(partnerItem: PartnerItem): Promise<PartnerItem>;
  list(): Promise<PartnerItem[]>;
  findById(id: string): Promise<PartnerItem>;
}