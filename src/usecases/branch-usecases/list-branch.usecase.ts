import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";

export type ListBranchInputDto = void;

export type ListBranchOutputDto = {
  branchs: {
    id: string;
    name: string;
    branchOrder: string;
  document: string | null;
    companyForeignId: string;
  }[];
};

export class ListBranchUsecase
  implements Usecase<ListBranchInputDto, ListBranchOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private branchGateway: BranchGateway) {}

  public static create(
    branchGateway: BranchGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListBranchUsecase(branchGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListBranchInputDto,
    authenticatedUsername?: string,
  ): Promise<ListBranchOutputDto> {
    let branchs: Branch[];

    let permission: boolean;
    [branchs, permission] = await Promise.all([
      this.branchGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Branch.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(branchs);

    return output;
  }

  private presentOutput(branchs: Branch[]): ListBranchOutputDto {
    return {
      branchs: branchs.map((branch) => {
        return {
          id: branch.id,
          name: branch.name,
          branchOrder: branch.branchOrder,
      document: branch.document,
          companyForeignId: branch.companyForeignId,
        };
      }),
    };
  }
}
