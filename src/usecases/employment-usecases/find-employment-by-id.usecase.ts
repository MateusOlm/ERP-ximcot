import { EmploymentGateway } from "@/domain/entities/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/employment/employment";

export type FindEmploymentByIdInputDto = {
  userForeignId: string;
  companyForeignId: string;
};

export type FindEmploymentByIdOutputDto = {
  companyForeignId: string;
  isEnable: boolean;
};

export class FindEmploymentByIdUsecase implements Usecase<
  FindEmploymentByIdInputDto,
  FindEmploymentByIdOutputDto
> {
  private constructor(private employmentGateway: EmploymentGateway) {}

  public static create(employmentGateway: EmploymentGateway) {
    return new FindEmploymentByIdUsecase(employmentGateway);
  }

  async execute({
    userForeignId,
    companyForeignId,
  }: FindEmploymentByIdInputDto): Promise<FindEmploymentByIdOutputDto> {
    let employment: Employment;

    employment = await this.employmentGateway.findById(
      userForeignId,
      companyForeignId,
    );

    const output = this.presentOutput(employment);

    return output;
  }

  private presentOutput(employment: Employment): FindEmploymentByIdOutputDto {
    const output: FindEmploymentByIdOutputDto = {
      companyForeignId: employment.companyForeignId,
      isEnable: employment.isEnable,
    };

    return output;
  }
}
