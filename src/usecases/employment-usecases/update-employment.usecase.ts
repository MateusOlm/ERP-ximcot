import { EmploymentGateway } from "@/domain/entities/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/employment/employment";

export type UpdateEmploymentInputDto = {
  userForeignId: string;
  companyForeignId: string;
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
  }: UpdateEmploymentInputDto): Promise<UpdateEmploymentOutputDto> {
    const updatedEmployment = Employment.create(userForeignId, companyForeignId);

    await this.employmentGateway.save(updatedEmployment);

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
