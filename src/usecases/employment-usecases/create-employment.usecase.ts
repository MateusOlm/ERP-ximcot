import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateEmploymentInputDto = {
  userForeignId: string;
  companyForeignId: string;
};

export type CreateEmploymentOutputDto = {
  companyForeignId: string;
  isEnable: boolean;
};

export class CreateEmploymentUsecase implements Usecase<
  CreateEmploymentInputDto,
  CreateEmploymentOutputDto
> {
  private constructor(private employmentGateway: EmploymentGateway) {}

  public static create(employmentGateway: EmploymentGateway) {
    return new CreateEmploymentUsecase(employmentGateway);
  }

  async execute({
    userForeignId,
    companyForeignId,
  }: CreateEmploymentInputDto): Promise<CreateEmploymentOutputDto> {
    const existEmployment = await this.employmentGateway.findByUserForeignIdAndCompanyForeignId(userForeignId, companyForeignId);

    if (existEmployment) {
      throw new ResourceAlreadyExistError("Already exist a employment with submitted company");
    }
    
    const newEmployment = Employment.create(userForeignId, companyForeignId);

    await this.employmentGateway.save(newEmployment);

    const output = this.presentOutput(newEmployment);

    return output;
  }

  private presentOutput(employment: Employment): CreateEmploymentOutputDto {
    const output: CreateEmploymentOutputDto = {
      companyForeignId: employment.companyForeignId,
      isEnable: employment.isEnable,
    };

    return output;
  }
}
