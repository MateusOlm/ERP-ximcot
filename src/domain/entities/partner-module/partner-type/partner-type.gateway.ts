import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";


export interface PartnerTypeGateway {
  save(partnerType: PartnerType): Promise<PartnerType>;
  update(partnerType: PartnerType): Promise<PartnerType>;
  list(): Promise<PartnerType[]>;
  findById(id: string): Promise<PartnerType>;
  findByName(name: string): Promise<PartnerType>;
}