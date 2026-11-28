import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateBranchInputDto = {
  id: string;
  name: string;
  branchOrder: string;
  document: string;
  companyForeignId: string;
};

export type UpdateBranchOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  document: string | null;
  companyForeignId: string;
};

export class UpdateBranchUsecase
  implements Usecase<UpdateBranchInputDto, UpdateBranchOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private branchGateway: BranchGateway) {}

  public static create(
    branchGateway: BranchGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateBranchUsecase(branchGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, name, branchOrder, document, companyForeignId }: UpdateBranchInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateBranchOutputDto> {
    const [existBranch, permission] = await Promise.all([
      this.branchGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Branch.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existBranch) {
      throw new ResourceNotFoundError(
        "Not found a branch with the submitted id",
      );
    }

    const updatedBranch = Branch.create(
      id,
      name,
      branchOrder,
      companyForeignId,
      document,
    );

    await this.branchGateway.save(updatedBranch);

    const output = this.presentOutput(updatedBranch);

    return output;
  }

  private presentOutput(branch: Branch): UpdateBranchOutputDto {
    const output: UpdateBranchOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      document: branch.document,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
