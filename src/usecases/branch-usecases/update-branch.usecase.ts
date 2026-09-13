import { BranchGateway } from "@/domain/entities/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/branch/branch";

export type UpdateBranchInputDto = {
  id: string;
  name: string;
  branchOrder: string;
};

export type UpdateBranchOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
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
  }: UpdateBranchInputDto): Promise<UpdateBranchOutputDto> {
    const updatedBranch = Branch.create(id, name, branchOrder);

    await this.branchGateway.save(updatedBranch);

    const output = this.presentOutput(updatedBranch);

    return output;
  }

  private presentOutput(branch: Branch): UpdateBranchOutputDto {
    const output: UpdateBranchOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
    };

    return output;
  }
}
