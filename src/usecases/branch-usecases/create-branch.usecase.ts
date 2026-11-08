import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateBranchInputDto = {
  name: string;
  branchOrder: string;
  companyForeignId: string;
};

export type CreateBranchOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
};

export class CreateBranchUsecase implements Usecase<
  CreateBranchInputDto,
  CreateBranchOutputDto
> {
  private constructor(private branchGateway: BranchGateway) {}

  public static create(branchGateway: BranchGateway) {
    return new CreateBranchUsecase(branchGateway);
  }

  async execute({
    name,
    branchOrder,
    companyForeignId,
  }: CreateBranchInputDto): Promise<CreateBranchOutputDto> {
    const existBranch = await this.branchGateway.findByCompanyForeignIdAndBranchOrder(companyForeignId, branchOrder);

    if (existBranch) {
      throw new ResourceAlreadyExistError("Already exist branch with the submitted branch order");
    }
    
    const newBranch = Branch.create(undefined, name, branchOrder, companyForeignId);

    await this.branchGateway.save(newBranch);

    const output = this.presentOutput(newBranch);

    return output;
  }

  private presentOutput(branch: Branch): CreateBranchOutputDto {
    const output: CreateBranchOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
