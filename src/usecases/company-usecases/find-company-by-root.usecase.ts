import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";
import { cnpjRoot } from "@/domain/entities/field-format";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCompanyByRootInputDto = {
  root: string;
};

export type FindCompanyByRootOutputDto = {
  id: string;
  name: string;
  root: string;
};

export class FindCompanyByRootUsecase
  implements Usecase<FindCompanyByRootInputDto, FindCompanyByRootOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(
    companyGateway: CompanyGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindCompanyByRootUsecase(companyGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { root }: FindCompanyByRootInputDto,
    authenticatedUsername?: string,
  ): Promise<FindCompanyByRootOutputDto> {
    let company: Company;

    let permission: boolean;
    [company, permission] = await Promise.all([
      this.companyGateway.findByRoot(cnpjRoot(root)),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Company.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
