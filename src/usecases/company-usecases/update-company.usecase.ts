import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateCompanyInputDto = {
  id: string;
  name: string;
  root: string;
};

export type UpdateCompanyOutputDto = {
  id: string;
  name: string;
  root: string;
};

export class UpdateCompanyUsecase implements Usecase<
  UpdateCompanyInputDto,
  UpdateCompanyOutputDto
> {
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(companyGateway: CompanyGateway) {
    return new UpdateCompanyUsecase(companyGateway);
  }

  async execute({
    id,
    name,
    root,
  }: UpdateCompanyInputDto): Promise<UpdateCompanyOutputDto> {
    const existCompany = await this.companyGateway.findById(id);

    if (!existCompany) {
      throw new ResourceNotFoundError("Not found a company with submitted id");
    }
    
    const updatedCompany = Company.create(id, name, root);

    await this.companyGateway.save(updatedCompany);

    const output = this.presentOutput(updatedCompany);

    return output;
  }

  private presentOutput(company: Company): UpdateCompanyOutputDto {
    const output: UpdateCompanyOutputDto = {
      id: company.id,
      name: company.name,
      root: company.root,
    };

    return output;
  }
}
