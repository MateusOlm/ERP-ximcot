import { BranchGateway } from "@/domain/entities/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/branch/branch";

export type FindBranchByIdInputDto = {
  id: string;
};

export type FindBranchByIdOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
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

    const output = this.presentOutput(branch);

    return output;
  }

  private presentOutput(branch: Branch): FindBranchByIdOutputDto {
    const output: FindBranchByIdOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
    };

    return output;
  }
}
