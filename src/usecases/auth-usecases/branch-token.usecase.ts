import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "../usecases";

export type BranchTokenInputDto = {
  id: string;
  username: string;
};

export type BranchTokenOutputDto = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
  companyName: string;
};

export class BranchTokenUsecase implements Usecase<
  BranchTokenInputDto,
  BranchTokenOutputDto
> {
  private constructor(
    private readonly branchGateway: BranchGateway,
    private readonly userGateway: UserGateway,
  ) {}

  public static create(branchGateway: BranchGateway, userGateway: UserGateway) {
    return new BranchTokenUsecase(branchGateway, userGateway);
  }

  async execute({
    id,
    username,
  }: BranchTokenInputDto): Promise<BranchTokenOutputDto> {
    const [branch, user] = await Promise.all([
      this.branchGateway.findById(id),
      this.userGateway.findByUsername(username),
    ]);

    if (!user) {
      throw new ResourceNotFoundError("Not found a user");
    }

    if (!branch) {
      throw new ResourceNotFoundError(
        "Not found a branch with the submitted id",
      );
    }

    const canAccessBranch = user.employments.some(
      (employment) =>
        employment.isEnable && employment.branchForeignId === branch.id,
    );

    if (!canAccessBranch) {
      throw new PermissionDenied("The user can not access");
    }

    const output = this.presentOutput(branch);

    return output;
  }

  private presentOutput(branch: Branch): BranchTokenOutputDto {
    const output: BranchTokenOutputDto = {
      id: branch.id,
      name: branch.name,
      branchOrder: branch.branchOrder,
      companyForeignId: branch.companyForeignId,
      companyName: branch.company.name,
    };

    return output;
  }
}
