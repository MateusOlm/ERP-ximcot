import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindEmploymentByUserFkAndCompanyFkInputDto = {
  userForeignId: string;
  branchForeignId: string;
};

export type FindEmploymentByUserFkAndCompanyFkOutputDto = {
  isEnable: boolean;
  branch: {
    id: string;
    name: string;
  };
};

export class FindEmploymentByUserFkAndCompanyFkUsecase implements Usecase<
  FindEmploymentByUserFkAndCompanyFkInputDto,
  FindEmploymentByUserFkAndCompanyFkOutputDto
> {
  private constructor(private employmentGateway: EmploymentGateway) {}

  public static create(employmentGateway: EmploymentGateway) {
    return new FindEmploymentByUserFkAndCompanyFkUsecase(employmentGateway);
  }

  async execute({
    userForeignId,
    branchForeignId,
  }: FindEmploymentByUserFkAndCompanyFkInputDto): Promise<FindEmploymentByUserFkAndCompanyFkOutputDto> {
    let employment: Employment;

    employment =
      await this.employmentGateway.findByUserForeignIdAndBranchForeignId(
        userForeignId,
        branchForeignId,
      );

    if (!employment) {
      throw new ResourceNotFoundError(
        "Not found a emplyment with submitted id",
      );
    }

    const output = this.presentOutput(employment);

    return output;
  }

  private presentOutput(
    employment: Employment,
  ): FindEmploymentByUserFkAndCompanyFkOutputDto {
    const output: FindEmploymentByUserFkAndCompanyFkOutputDto = {
      isEnable: employment.isEnable,
      branch: {
        id: employment.branch.id,
        name: employment.branch.name,
      },
    };

    return output;
  }
}
