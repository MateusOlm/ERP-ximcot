import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";

export type ListDepositInputDto = {
  branchForeignId: string;
};

export type ListDepositOutputDto = {
  deposits: {
    id: string;
    name: string;
  }[];
};

export class ListDepositUsecase
  implements Usecase<ListDepositInputDto, ListDepositOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private depositGateway: DepositGateway) {}

  public static create(
    depositGateway: DepositGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListDepositUsecase(depositGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { branchForeignId }: ListDepositInputDto,
    authenticatedUsername?: string,
  ): Promise<ListDepositOutputDto> {
    let deposits: Deposit[];

    let permission: boolean;
    [deposits, permission] = await Promise.all([
      this.depositGateway.list(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Deposit.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(deposits);

    return output;
  }

  private presentOutput(deposits: Deposit[]): ListDepositOutputDto {
    return {
      deposits: deposits.map((deposit) => {
        return {
          id: deposit.id,
          name: deposit.name,
        };
      }),
    };
  }
}
