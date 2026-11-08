import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateCompanyInputDto = {
  name: string;
  root: string;
};

export type CreateCompanyOutputDto = {
  id: string;
  name: string;
  root: string;
};

export class CreateCompanyUsecase implements Usecase<
  CreateCompanyInputDto,
  CreateCompanyOutputDto
> {
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(companyGateway: CompanyGateway) {
    return new CreateCompanyUsecase(companyGateway);
  }

  async execute({
    name,
    root,
  }: CreateCompanyInputDto): Promise<CreateCompanyOutputDto> {
    const existCompany = await this.companyGateway.findByRoot(root);

    if (existCompany) {
      throw new ResourceAlreadyExistError("Already exist a company with submitted root");
    }
    
    const newCompany = Company.create(undefined, name, root);

    await this.companyGateway.save(newCompany);

    const output = this.presentOutput(newCompany);

    return output;
  }

  private presentOutput(company: Company): CreateCompanyOutputDto {
    const output: CreateCompanyOutputDto = {
      id: company.id,
      name: company.name,
      root: company.root,
    };

    return output;
  }
}
