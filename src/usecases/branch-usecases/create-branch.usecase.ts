import { BranchGateway } from "@/domain/entities/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/branch/branch";

export type CreateBranchInputDto = {
  name: string;
  branchOrder: string;
};

export type CreateBranchOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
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
  }: CreateBranchInputDto): Promise<CreateBranchOutputDto> {
    const newBranch = Branch.create(undefined, name, branchOrder);

    await this.branchGateway.save(newBranch);

    const output = this.presentOutput(newBranch);

    return output;
  }

  private presentOutput(branch: Branch): CreateBranchOutputDto {
    const output: CreateBranchOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
    };

    return output;
  }
}
