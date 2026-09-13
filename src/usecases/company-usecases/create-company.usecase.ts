import { CompanyGateway } from "@/domain/entities/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company/company";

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
