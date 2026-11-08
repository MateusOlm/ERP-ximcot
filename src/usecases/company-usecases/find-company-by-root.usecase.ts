import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCompanyByRootInputDto = {
  root: string;
};

export type FindCompanyByRootOutputDto = {
  id: string;
  name: string;
  root: string;
};

export class FindCompanyByRootUsecase implements Usecase<
  FindCompanyByRootInputDto,
  FindCompanyByRootOutputDto
> {
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(companyGateway: CompanyGateway) {
    return new FindCompanyByRootUsecase(companyGateway);
  }

  async execute({
    root,
  }: FindCompanyByRootInputDto): Promise<FindCompanyByRootOutputDto> {
    let company: Company;

    company = await this.companyGateway.findById(root);

    if (!company) {
      throw new ResourceNotFoundError("Not found a company with submitted id");
    }

    const output = this.presentOutput(company);

    return output;
  }

  private presentOutput(company: Company): FindCompanyByRootOutputDto {
    const output: FindCompanyByRootOutputDto = {
      id: company.id,
      name: company.name,
      root: company.root,
    };

    return output;
  }
}
