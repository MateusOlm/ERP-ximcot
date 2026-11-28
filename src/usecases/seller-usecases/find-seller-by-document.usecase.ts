import { digitsOnly } from "@/domain/entities/field-format";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Seller } from "@/domain/entities/order-module/seller/seller";

export type FindSellerByDocumentInputDTO = {
  document: string;
};

export type FindSellerByDocumentOutputDTO = {
  id: string;
  name: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class FindSellerByDocumentUsecase
  implements
    Usecase<FindSellerByDocumentInputDTO, FindSellerByDocumentOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(
    sellerGateway: SellerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindSellerByDocumentUsecase(sellerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { document }: FindSellerByDocumentInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindSellerByDocumentOutputDTO> {
    let seller: Seller;

    let permission: boolean;
    [seller, permission] = await Promise.all([
      this.sellerGateway.findByDocument(digitsOnly(document, "document")),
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
      throw new ResourceNotFoundError(
        "Not found a seller with submitted document",
      );
    }

    const output = this.presentOutput(seller);

    return output;
  }

  private presentOutput(seller: Seller): FindSellerByDocumentOutputDTO {
    const output: FindSellerByDocumentOutputDTO = {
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
