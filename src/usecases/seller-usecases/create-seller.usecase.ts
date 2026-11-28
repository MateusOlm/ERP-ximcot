import { digitsOnly } from "@/domain/entities/field-format";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreateSellerInputDto = {
  name: string;
  document?: string | null;
  email: string | null;
  telephone: string | null;
};

export type CreateSellerOutputDto = {
  id: string;
  name: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class CreateSellerUsecase
  implements Usecase<CreateSellerInputDto, CreateSellerOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(
    sellerGateway: SellerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateSellerUsecase(sellerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { name, document = null, email, telephone }: CreateSellerInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateSellerOutputDto> {
    const [existSeller, permission] = await Promise.all([
      document ? this.sellerGateway.findByDocument(digitsOnly(document, "document")) : null,
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Seller.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (existSeller) {
      throw new ResourceAlreadyExistError(
        "Already exists a seller with the submitted document",
      );
    }

    const newSeller = Seller.create(
      undefined,
      name,
      document,
      email,
      telephone,
      true,
    );

    await this.sellerGateway.save(newSeller);

    const output = this.presentOutput(newSeller);

    return output;
  }

  private presentOutput(seller: Seller): CreateSellerOutputDto {
    const output: CreateSellerOutputDto = {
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
