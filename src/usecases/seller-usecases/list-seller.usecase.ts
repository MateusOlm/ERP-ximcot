import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListSellerInputDTO = void;

export type ListSellerOutputDTO = {
  sellers: {
    id: string;
    name: string;
    document: string | null;
    email: string | null;
    telephone: string | null;
    isEnable: boolean;
  }[];
};

export class ListSellerUsecase
  implements Usecase<ListSellerInputDTO, ListSellerOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(
    sellerGateway: SellerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListSellerUsecase(sellerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    _input: void,
    authenticatedUsername?: string,
  ): Promise<ListSellerOutputDTO> {
    let sellers: Seller[];

    let permission: boolean;
    [sellers, permission] = await Promise.all([
      this.sellerGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Seller.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(sellers);

    return output;
  }

  private presentOutput(sellers: Seller[]): ListSellerOutputDTO {
    return {
      sellers: sellers.map((seller) => {
        return {
          id: seller.id,
          name: seller.name,
          document: seller.document,
          email: seller.email,
          telephone: seller.telephone,
          isEnable: seller.isEnable,
        };
      }),
    };
  }
}
