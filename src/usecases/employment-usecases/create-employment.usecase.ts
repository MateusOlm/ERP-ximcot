import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type CreateEmploymentInputDto = {
  userForeignId: string;
  branchForeignId: string;
};

export type CreateEmploymentOutputDto = {
  isEnable: boolean;
  branch: {
    id: string;
    name: string;
  };
};

export class CreateEmploymentUsecase implements Usecase<
  CreateEmploymentInputDto,
  CreateEmploymentOutputDto
> {
  private constructor(
    private readonly employmentGateway: EmploymentGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    employmentGateway: EmploymentGateway,
    branchGateway: BranchGateway,
  ) {
    return new CreateEmploymentUsecase(employmentGateway, branchGateway);
  }

  async execute({
    userForeignId,
    branchForeignId,
  }: CreateEmploymentInputDto): Promise<CreateEmploymentOutputDto> {
    const [existEmployment, branch] = await Promise.all([
      this.employmentGateway.findByUserForeignIdAndBranchForeignId(
        userForeignId,
        branchForeignId,
      ),
      this.branchGateway.findById(branchForeignId),
    ]);

    if (existEmployment) {
      throw new ResourceAlreadyExistError(
        "Already exist an employment with submitted branch",
      );
    }

    if (!branch) {
      throw new ResourceNotFoundError("Not found a branch with submitted id");
    }

    const newEmployment = Employment.create(userForeignId, true, branch);

    await this.employmentGateway.save(newEmployment);

    const output = this.presentOutput(newEmployment);

    return output;
  }

  private presentOutput(employment: Employment): CreateEmploymentOutputDto {
    const output: CreateEmploymentOutputDto = {
      isEnable: employment.isEnable,
      branch: {
        id: employment.branch.id,
        name: employment.branch.name,
      },
    };

    return output;
  }
}
