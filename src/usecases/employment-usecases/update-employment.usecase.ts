import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";
import { Usecase } from "../usecases";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";

export type UpdateEmploymentInputDto = {
  userForeignId: string;
  branchForeignId: string;
  isEnable?: boolean;
};

export type UpdateEmploymentOutputDto = {
  isEnable: boolean;
  branch: {
    id: string;
    name: string;
  };
};

export class UpdateEmploymentUsecase
  implements Usecase<UpdateEmploymentInputDto, UpdateEmploymentOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly employmentGateway: EmploymentGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    employmentGateway: EmploymentGateway,
    branchGateway: BranchGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateEmploymentUsecase(
      employmentGateway,
      branchGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      userForeignId,
      branchForeignId,
      isEnable = true,
    }: UpdateEmploymentInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateEmploymentOutputDto> {
    const [existEmployment, branch, permission] = await Promise.all([
      this.employmentGateway.findByUserForeignIdAndBranchForeignId(
        userForeignId,
        branchForeignId,
      ),
      this.branchGateway.findById(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Employment.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existEmployment) {
      throw new ResourceNotFoundError(
        "Not found a employment with submitted id",
      );
    }

    if (!branch) {
      throw new ResourceNotFoundError("Not found a branch with submitted id");
    }

    const updatedEmployment = Employment.create(
      userForeignId,
      isEnable,
      branch,
    );

    await this.employmentGateway.update(updatedEmployment);

    const output = this.presentOutput(updatedEmployment);

    return output;
  }

  private presentOutput(employment: Employment): UpdateEmploymentOutputDto {
    const output: UpdateEmploymentOutputDto = {
      isEnable: employment.isEnable,
      branch: {
        id: employment.branch.id,
        name: employment.branch.name,
      },
    };

    return output;
  }
}
