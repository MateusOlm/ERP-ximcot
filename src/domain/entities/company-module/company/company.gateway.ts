import { Company } from "@/domain/entities/company-module/company/company";

export interface CompanyGateway {
  save(company: Company): Promise<Company>;
  update(company: Company): Promise<Company>;
  list(): Promise<Company[]>;
  findById(id: string): Promise<Company>;
  findByRoot(root: string): Promise<Company>;
}