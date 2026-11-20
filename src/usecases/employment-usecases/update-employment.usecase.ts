import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateEmploymentInputDto = {
  userForeignId: string;
  companyForeignId: string;
  isEnable?: boolean;
};

export type UpdateEmploymentOutputDto = {
  companyForeignId: string;
  isEnable: boolean;
};

export class UpdateEmploymentUsecase implements Usecase<
  UpdateEmploymentInputDto,
  UpdateEmploymentOutputDto
> {
  private constructor(private employmentGateway: EmploymentGateway) {}

  public static create(employmentGateway: EmploymentGateway) {
    return new UpdateEmploymentUsecase(employmentGateway);
  }

  async execute({
    userForeignId,
    companyForeignId,
    isEnable = true,
  }: UpdateEmploymentInputDto): Promise<UpdateEmploymentOutputDto> {
    const existEmployment = await this.employmentGateway.findByUserForeignIdAndCompanyForeignId(userForeignId, companyForeignId);

    if (!existEmployment) {
      throw new ResourceNotFoundError("Not found a employment with submitted id");
    }
    
    const updatedEmployment = Employment.create(userForeignId, isEnable, companyForeignId);

    await this.employmentGateway.update(updatedEmployment);

    const output = this.presentOutput(updatedEmployment);

    return output;
  }

  private presentOutput(employment: Employment): UpdateEmploymentOutputDto {
    const output: UpdateEmploymentOutputDto = {
      companyForeignId: employment.companyForeignId,
      isEnable: employment.isEnable,
    };

    return output;
  }
}
