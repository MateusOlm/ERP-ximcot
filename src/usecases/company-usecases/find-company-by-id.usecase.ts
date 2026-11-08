import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCompanyByIdInputDto = {
  id: string;
};

export type FindCompanyByIdOutputDto = {
  id: string;
  name: string;
  root: string;
};

export class FindCompanyByIdUsecase implements Usecase<
  FindCompanyByIdInputDto,
  FindCompanyByIdOutputDto
> {
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(companyGateway: CompanyGateway) {
    return new FindCompanyByIdUsecase(companyGateway);
  }

  async execute({
    id,
  }: FindCompanyByIdInputDto): Promise<FindCompanyByIdOutputDto> {
    let company: Company;

    company = await this.companyGateway.findById(id);

    if (!company) {
      throw new ResourceNotFoundError("Not found a company with submitted id");
    }

    const output = this.presentOutput(company);

    return output;
  }

  private presentOutput(company: Company): FindCompanyByIdOutputDto {
    const output: FindCompanyByIdOutputDto = {
      id: company.id,
      name: company.name,
      root: company.root,
    };

    return output;
  }
}
