import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";

export type ListCompanyInputDto = void;

export type ListCompanyOutputDto = {
  companies: {
    id: string;
    name: string;
    root: string;
  }[];
};

export class ListCompanyUsecase implements Usecase<
  ListCompanyInputDto,
  ListCompanyOutputDto
> {
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(companyGateway: CompanyGateway) {
    return new ListCompanyUsecase(companyGateway);
  }

  async execute(input: ListCompanyInputDto): Promise<ListCompanyOutputDto> {
    let companies: Company[];

    companies = await this.companyGateway.list();

    const output = this.presentOutput(companies);

    return output;
  }

  private presentOutput(companies: Company[]): ListCompanyOutputDto {
    return {
      companies: companies.map((company) => {
        return {
          id: company.id,
          name: company.name,
          root: company.root,
        };
      }),
    };
  }
}
