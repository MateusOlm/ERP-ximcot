import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateSellerInputDTO = {
  id: string;
  name: string;
  document?: string | null;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export type UpdateSellerOutputDTO = {
  id: string;
  name: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class UpdateSellerUsecase
  implements Usecase<UpdateSellerInputDTO, UpdateSellerOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(
    sellerGateway: SellerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateSellerUsecase(sellerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, name, document = null, email, telephone, isEnable }: UpdateSellerInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdateSellerOutputDTO> {
    const [existSeller, permission] = await Promise.all([
      this.sellerGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Seller.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existSeller) {
      throw new ResourceNotFoundError("Not found a seller with submitted id");
    }

    const updatedSeller = Seller.create(
      id,
      name,
      document,
      email,
      telephone,
      isEnable,
    );

    await this.sellerGateway.update(updatedSeller);

    const output = this.presentOutput(updatedSeller);

    return output;
  }

  private presentOutput(seller: Seller): UpdateSellerOutputDTO {
    const output: UpdateSellerOutputDTO = {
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
