import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindBranchByCompanyFkAndBranchOrderInputDto = {
  branchOrder: string;
  companyForeignId: string;
};

export type FindBranchByCompanyFkAndBranchOrderOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
};

export class FindBranchByCompanyFkAndBranchOrderUsecase implements Usecase<
  FindBranchByCompanyFkAndBranchOrderInputDto,
  FindBranchByCompanyFkAndBranchOrderOutputDto
> {
  private constructor(private branchGateway: BranchGateway) {}

  public static create(branchGateway: BranchGateway) {
    return new FindBranchByCompanyFkAndBranchOrderUsecase(branchGateway);
  }

  async execute({
    branchOrder,
    companyForeignId,
  }: FindBranchByCompanyFkAndBranchOrderInputDto): Promise<FindBranchByCompanyFkAndBranchOrderOutputDto> {
    let branch: Branch;

    branch = await this.branchGateway.findByCompanyForeignIdAndBranchOrder(companyForeignId, branchOrder);

    if (!branch) {
      throw new ResourceNotFoundError(
        "Not found a branch with the submitted branch order",
      );
    }

    const output = this.presentOutput(branch);

    return output;
  }

  private presentOutput(
    branch: Branch,
  ): FindBranchByCompanyFkAndBranchOrderOutputDto {
    const output: FindBranchByCompanyFkAndBranchOrderOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
