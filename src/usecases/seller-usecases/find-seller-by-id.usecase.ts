import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindSellerByIdInputDTO = {
  id: string;
};

export type FindSellerByIdOutputDTO = {
  id: string;
  name: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class FindSellerByIdUsecase
  implements Usecase<FindSellerByIdInputDTO, FindSellerByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(
    sellerGateway: SellerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindSellerByIdUsecase(sellerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindSellerByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindSellerByIdOutputDTO> {
    let seller: Seller;

    let permission: boolean;
    [seller, permission] = await Promise.all([
      this.sellerGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Seller.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!seller) {
      throw new ResourceNotFoundError("Not found a seller with submitted id");
    }

    const output = this.presentOutput(seller);

    return output;
  }

  private presentOutput(seller: Seller): FindSellerByIdOutputDTO {
    const output: FindSellerByIdOutputDTO = {
      id: seller.id,
      name: seller.name,
      document: seller.document,
      email: seller.email,
      telephone: seller.telephone,
      isEnable: seller.isEnable,
    };

    return output;
  }
}
