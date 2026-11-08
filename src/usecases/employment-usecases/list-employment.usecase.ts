import { Employment } from "@/domain/entities/company-module/employment/employment";
import { Usecase } from "../usecases";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";

export type ListEmploymentInputDto = {
  username: string;
};

export type ListEmploymentOutputDto = {
  employments: {
    companyForeignId: string;
    isEnable: boolean;
  }[];
};

export class ListEmploymentUsecase implements Usecase<
  ListEmploymentInputDto,
  ListEmploymentOutputDto
> {
  private constructor(private employmentsGateway: EmploymentGateway) {}

  public static create(employmentsGateway: EmploymentGateway) {
    return new ListEmploymentUsecase(employmentsGateway);
  }

  async execute({
    username,
  }: ListEmploymentInputDto): Promise<ListEmploymentOutputDto> {
    let employments: Employment[];

    employments = await this.employmentsGateway.list(username);

    const output = this.presentOutput(employments);

    return output;
  }

  private presentOutput(employments: Employment[]): ListEmploymentOutputDto {
    return {
      employments: employments.map((employment) => {
        return {
          companyForeignId: employment.companyForeignId,
          isEnable: employment.isEnable,
        };
      }),
    };
  }
}
