import { Seller } from "@/domain/entities/seller/seller";
import { SellerGateway } from "@/domain/entities/seller/seller.gateway";
import { Usecase } from "@/usecases/usecases";

export type UpdateSellerInputDTO = {
  id: string;
  name: string;
  document: string | null;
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
