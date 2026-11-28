import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { Usecase } from "../usecases";
import { Company } from "@/domain/entities/company-module/company/company";
import { cnpjRoot } from "@/domain/entities/field-format";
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

export class CreateCompanyUsecase
  implements Usecase<CreateCompanyInputDto, CreateCompanyOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private companyGateway: CompanyGateway) {}

  public static create(
    companyGateway: CompanyGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateCompanyUsecase(companyGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { name, root }: CreateCompanyInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateCompanyOutputDto> {
    const [existCompany, permission] = await Promise.all([
      this.companyGateway.findByRoot(cnpjRoot(root)),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Company.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (existCompany) {
      throw new ResourceAlreadyExistError(
        "Already exist a company with submitted root",
      );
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
