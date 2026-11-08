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
  document: string;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class FindSellerByDocumentUsecase implements Usecase<
  FindSellerByDocumentInputDTO,
  FindSellerByDocumentOutputDTO
> {
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(sellerGateway: SellerGateway) {
    return new FindSellerByDocumentUsecase(sellerGateway);
  }

  public async execute({
    document,
  }: FindSellerByDocumentInputDTO): Promise<FindSellerByDocumentOutputDTO> {
    let seller: Seller;

    seller = await this.sellerGateway.findByDocument(document);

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
