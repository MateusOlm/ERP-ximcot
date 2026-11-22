import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class UpdateCompanyUsecase
  implements Usecase<UpdateCompanyInputDto, UpdateCompanyOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(
    companyGateway: CompanyGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateCompanyUsecase(companyGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, name, root }: UpdateCompanyInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateCompanyOutputDto> {
    const [existCompany, permission] = await Promise.all([
      this.companyGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Company.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
