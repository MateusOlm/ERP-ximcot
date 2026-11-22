import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class FindCompanyByIdUsecase
  implements Usecase<FindCompanyByIdInputDto, FindCompanyByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(
    companyGateway: CompanyGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindCompanyByIdUsecase(companyGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindCompanyByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindCompanyByIdOutputDto> {
    let company: Company;

    let permission: boolean;
    [company, permission] = await Promise.all([
      this.companyGateway.findById(id),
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

  private presentOutput(company: Company): FindCompanyByIdOutputDto {
    const output: FindCompanyByIdOutputDto = {
      id: company.id,
      name: company.name,
      root: company.root,
    };

    return output;
  }
}
