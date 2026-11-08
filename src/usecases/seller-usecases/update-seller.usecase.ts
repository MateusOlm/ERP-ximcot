import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateSellerInputDTO = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export type UpdateSellerOutputDTO = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class UpdateSellerUsecase implements Usecase<
  UpdateSellerInputDTO,
  UpdateSellerOutputDTO
> {
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(sellerGateway: SellerGateway) {
    return new UpdateSellerUsecase(sellerGateway);
  }

  public async execute({
    id,
    name,
    document,
    email,
    telephone,
    isEnable
  }: UpdateSellerInputDTO): Promise<UpdateSellerOutputDTO> {

    const existSeller = await this.sellerGateway.findById(id);

    if (!existSeller) {
      throw new ResourceNotFoundError("Not found a seller with submitted id");
    }

    const updatedSeller = Seller.create(
      id,
      name,
      document,
      email,
      telephone,
      isEnable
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
      isEnable: seller.isEnable
    };

    return output;
  }
}
