import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindDepositByIdInputDto = {
  id: string;
  branchForeignId: string;
};

export type FindDepositByIdOutputDto = {
  id: string;
  name: string;
};

export class FindDepositByIdUsecase
  implements Usecase<FindDepositByIdInputDto, FindDepositByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private depositGateway: DepositGateway) {}

  public static create(
    depositGateway: DepositGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindDepositByIdUsecase(depositGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, branchForeignId }: FindDepositByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindDepositByIdOutputDto> {
    let deposit: Deposit;

    let permission: boolean;
    [deposit, permission] = await Promise.all([
      this.depositGateway.findById(id, branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Deposit.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!deposit) {
      throw new ResourceNotFoundError("Not found a deposit with submitted id");
    }

    const output = this.presentOutput(deposit);

    return output;
  }

  private presentOutput(deposit: Deposit): FindDepositByIdOutputDto {
    const output: FindDepositByIdOutputDto = {
      id: deposit.id,
      name: deposit.name,
    };
    return output;
  }
}
