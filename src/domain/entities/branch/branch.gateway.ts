import { Branch } from "./branch";

export interface BranchGateway {
  save(branch: Branch): Promise<Branch>;
  update(branch: Branch): Promise<Branch>;
  list(): Promise<Branch[]>;
  findById(id: string): Promise<Branch>;
  findByCompanyForeignIdAndBranchOrder(
    companyForeignId: string,
    branchOrder: string,
  ): Promise<Branch>;
}
