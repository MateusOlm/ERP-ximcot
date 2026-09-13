import { Employment } from "./employment";

export interface EmploymentGateway {
  save(employment: Employment): Promise<Employment>;
  update(employment: Employment): Promise<Employment>;
  list(username: string): Promise<Employment[]>;
  findById(userForeignId: string, companyForeignId: string): Promise<Employment>;
}