import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindBranchByIdInputDto = {
  id: string;
};

export type FindBranchByIdOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
};

export class FindBranchByIdUsecase implements Usecase<
  FindBranchByIdInputDto,
  FindBranchByIdOutputDto
> {
  private constructor(private branchGateway: BranchGateway) {}

  public static create(branchGateway: BranchGateway) {
    return new FindBranchByIdUsecase(branchGateway);
  }

  async execute({
    id,
  }: FindBranchByIdInputDto): Promise<FindBranchByIdOutputDto> {
    let branch: Branch;

    branch = await this.branchGateway.findById(id);

    if (!branch) {
      throw new ResourceNotFoundError("Not found a branch with the submitted id");
    }

    const output = this.presentOutput(branch);

    return output;
  }

  private presentOutput(branch: Branch): FindBranchByIdOutputDto {
    const output: FindBranchByIdOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
