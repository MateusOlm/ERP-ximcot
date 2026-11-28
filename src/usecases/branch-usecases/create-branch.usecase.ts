import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateBranchInputDto = {
  name: string;
  branchOrder: string;
  document: string;
  companyForeignId: string;
};

export type CreateBranchOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  document: string | null;
  companyForeignId: string;
};

export class CreateBranchUsecase
  implements Usecase<CreateBranchInputDto, CreateBranchOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private branchGateway: BranchGateway) {}

  public static create(
    branchGateway: BranchGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateBranchUsecase(branchGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { name, branchOrder, document, companyForeignId }: CreateBranchInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateBranchOutputDto> {
    const [existBranch, permission] = await Promise.all([
      this.branchGateway.findByCompanyForeignIdAndBranchOrder(
        companyForeignId,
        branchOrder,
      ),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Branch.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (existBranch) {
      throw new ResourceAlreadyExistError(
        "Already exist branch with the submitted branch order",
      );
    }

    const newBranch = Branch.create(
      undefined,
      name,
      branchOrder,
      companyForeignId,
      document,
    );

    await this.branchGateway.save(newBranch);

    const output = this.presentOutput(newBranch);

    return output;
  }

  private presentOutput(branch: Branch): CreateBranchOutputDto {
    const output: CreateBranchOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      document: branch.document,
      companyForeignId: branch.companyForeignId,
    };

    return output;
  }
}
