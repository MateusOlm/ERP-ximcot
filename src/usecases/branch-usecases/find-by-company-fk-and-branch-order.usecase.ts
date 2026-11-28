import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindBranchByCompanyFkAndBranchOrderInputDto = {
  branchOrder: string;
  companyForeignId: string;
};

export type FindBranchByCompanyFkAndBranchOrderOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  document: string | null;
  companyForeignId: string;
};

export class FindBranchByCompanyFkAndBranchOrderUsecase
  implements
    Usecase<
      FindBranchByCompanyFkAndBranchOrderInputDto,
      FindBranchByCompanyFkAndBranchOrderOutputDto
    >
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private branchGateway: BranchGateway) {}

  public static create(
    branchGateway: BranchGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindBranchByCompanyFkAndBranchOrderUsecase(
      branchGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      branchOrder,
      companyForeignId,
    }: FindBranchByCompanyFkAndBranchOrderInputDto,
    authenticatedUsername?: string,
  ): Promise<FindBranchByCompanyFkAndBranchOrderOutputDto> {
    let branch: Branch;

    let permission: boolean;
    [branch, permission] = await Promise.all([
      this.branchGateway.findByCompanyForeignIdAndBranchOrder(
        companyForeignId,
        branchOrder,
      ),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Branch.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!branch) {
      throw new ResourceNotFoundError(
        "Not found a branch with the submitted branch order",
      );
    }

    const output = this.presentOutput(branch);

    return output;
  }

  private presentOutput(
    branch: Branch,
  ): FindBranchByCompanyFkAndBranchOrderOutputDto {
    const output: FindBranchByCompanyFkAndBranchOrderOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      document: branch.document,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
