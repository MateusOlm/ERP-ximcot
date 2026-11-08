import { Employment } from "@/domain/entities/company-module/employment/employment";

export interface EmploymentGateway {
  save(employment: Employment): Promise<Employment>;
  update(employment: Employment): Promise<Employment>;
  list(username: string): Promise<Employment[]>;
  findByUserForeignIdAndCompanyForeignId(userForeignId: string, companyForeignId: string): Promise<Employment>;
}