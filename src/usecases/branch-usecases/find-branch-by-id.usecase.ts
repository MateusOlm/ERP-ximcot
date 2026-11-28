import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindBranchByIdInputDto = {
  id: string;
};

export type FindBranchByIdOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  document: string | null;
  companyForeignId: string;
  companyName: string;
};

export class FindBranchByIdUsecase
  implements Usecase<FindBranchByIdInputDto, FindBranchByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private branchGateway: BranchGateway) {}

  public static create(
    branchGateway: BranchGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindBranchByIdUsecase(branchGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindBranchByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindBranchByIdOutputDto> {
    let branch: Branch;

    let permission: boolean;
    [branch, permission] = await Promise.all([
      this.branchGateway.findById(id),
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
        "Not found a branch with the submitted id",
      );
    }

    const output = this.presentOutput(branch);

    return output;
  }

  private presentOutput(branch: Branch): FindBranchByIdOutputDto {
    const output: FindBranchByIdOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      document: branch.document,
      companyForeignId: branch.companyForeignId,
      companyName: branch.company.name,
    };

    return output;
  }
}
