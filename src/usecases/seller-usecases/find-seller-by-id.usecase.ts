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
  document: string;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class FindSellerByIdUsecase implements Usecase<
  FindSellerByIdInputDTO,
  FindSellerByIdOutputDTO
> {
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(sellerGateway: SellerGateway) {
    return new FindSellerByIdUsecase(sellerGateway);
  }

  public async execute({
    id,
  }: FindSellerByIdInputDTO): Promise<FindSellerByIdOutputDTO> {
    let seller: Seller;

    seller = await this.sellerGateway.findById(id);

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
