import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class ListCompanyUsecase
  implements Usecase<ListCompanyInputDto, ListCompanyOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(
    companyGateway: CompanyGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListCompanyUsecase(companyGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListCompanyInputDto,
    authenticatedUsername?: string,
  ): Promise<ListCompanyOutputDto> {
    let companies: Company[];

    let permission: boolean;
    [companies, permission] = await Promise.all([
      this.companyGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Company.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
