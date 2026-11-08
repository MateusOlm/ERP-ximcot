import { Partner } from "@/domain/entities/partner-module/partner/partner";

export interface PartnerGateway {
  save(partner: Partner): Promise<Partner>;
  update(partner: Partner): Promise<Partner>;
  list(): Promise<Partner[]>;
  findById(id: string): Promise<Partner>;
  findByDocument(document: string): Promise<Partner>;
}
