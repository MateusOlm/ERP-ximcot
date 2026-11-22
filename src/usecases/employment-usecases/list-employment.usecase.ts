import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Employment } from "@/domain/entities/company-module/employment/employment";
import { Usecase } from "../usecases";
import { EmploymentGateway } from "@/domain/entities/company-module/employment/employment.gateway";

export type ListEmploymentInputDto = {
  username: string;
};

export type ListEmploymentOutputDto = {
  employments: {
    isEnable: boolean;
    branch: {
      id: string;
      name: string;
    };
  }[];
};

export class ListEmploymentUsecase
  implements Usecase<ListEmploymentInputDto, ListEmploymentOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private employmentsGateway: EmploymentGateway) {}

  public static create(
    employmentsGateway: EmploymentGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListEmploymentUsecase(employmentsGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { username }: ListEmploymentInputDto,
    authenticatedUsername?: string,
  ): Promise<ListEmploymentOutputDto> {
    let employments: Employment[];

    let permission: boolean;
    [employments, permission] = await Promise.all([
      this.employmentsGateway.list(username),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Employment.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(employments);

    return output;
  }

  private presentOutput(employments: Employment[]): ListEmploymentOutputDto {
    return {
      employments: employments.map((employment) => {
        return {
          isEnable: employment.isEnable,
          branch: {
            id: employment.branch.id,
            name: employment.branch.name,
          },
        };
      }),
    };
  }
}
