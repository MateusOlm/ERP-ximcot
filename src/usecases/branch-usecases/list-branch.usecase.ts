import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { Usecase } from "../usecases";
import { Branch } from "@/domain/entities/company-module/branch/branch";

export type ListBranchInputDto = void;

export type ListBranchOutputDto = {
  branchs: {
    id: string;
    name: string;
    branchOrder: string;
    companyForeignId: string;
  }[];
};

export class ListBranchUsecase implements Usecase<
  ListBranchInputDto,
  ListBranchOutputDto
> {
  private constructor(private branchGateway: BranchGateway) {}

  public static create(branchGateway: BranchGateway) {
    return new ListBranchUsecase(branchGateway);
  }

  async execute(input: ListBranchInputDto): Promise<ListBranchOutputDto> {
    let branchs: Branch[];

    branchs = await this.branchGateway.list();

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
          companyForeignId: branch.companyForeignId,
        };
      }),
    };
  }
}
