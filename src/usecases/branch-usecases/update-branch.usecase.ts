import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateBranchInputDto = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
};

export type UpdateBranchOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
};

export class UpdateBranchUsecase implements Usecase<
  UpdateBranchInputDto,
  UpdateBranchOutputDto
> {
  private constructor(private branchGateway: BranchGateway) {}

  public static create(branchGateway: BranchGateway) {
    return new UpdateBranchUsecase(branchGateway);
  }

  async execute({
    id,
    name,
    branchOrder,
    companyForeignId,
  }: UpdateBranchInputDto): Promise<UpdateBranchOutputDto> {
    const existBranch = await this.branchGateway.findById(id);

    if (!existBranch) {
      throw new ResourceNotFoundError("Not found a branch with the submitted id");
    }
    
    const updatedBranch = Branch.create(id, name, branchOrder, companyForeignId);

    await this.branchGateway.save(updatedBranch);

    const output = this.presentOutput(updatedBranch);

    return output;
  }

  private presentOutput(branch: Branch): UpdateBranchOutputDto {
    const output: UpdateBranchOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
