import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindEmploymentByUserFkAndCompanyFkInputDto = {
  userForeignId: string;
  branchForeignId: string;
};

export type FindEmploymentByUserFkAndCompanyFkOutputDto = {
  isEnable: boolean;
  branch: {
    id: string;
    name: string;
  };
};

export class FindEmploymentByUserFkAndCompanyFkUsecase
  implements
    Usecase<
      FindEmploymentByUserFkAndCompanyFkInputDto,
      FindEmploymentByUserFkAndCompanyFkOutputDto
    >
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private employmentGateway: EmploymentGateway) {}

  public static create(
    employmentGateway: EmploymentGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindEmploymentByUserFkAndCompanyFkUsecase(
      employmentGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      userForeignId,
      branchForeignId,
    }: FindEmploymentByUserFkAndCompanyFkInputDto,
    authenticatedUsername?: string,
  ): Promise<FindEmploymentByUserFkAndCompanyFkOutputDto> {
    let employment: Employment;

    let permission: boolean;
    [employment, permission] = await Promise.all([
      this.employmentGateway.findByUserForeignIdAndBranchForeignId(
        userForeignId,
        branchForeignId,
      ),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Employment.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!employment) {
      throw new ResourceNotFoundError(
        "Not found a emplyment with submitted id",
      );
    }

    const output = this.presentOutput(employment);

    return output;
  }

  private presentOutput(
    employment: Employment,
  ): FindEmploymentByUserFkAndCompanyFkOutputDto {
    const output: FindEmploymentByUserFkAndCompanyFkOutputDto = {
      isEnable: employment.isEnable,
      branch: {
        id: employment.branch.id,
        name: employment.branch.name,
      },
    };

    return output;
  }
}
