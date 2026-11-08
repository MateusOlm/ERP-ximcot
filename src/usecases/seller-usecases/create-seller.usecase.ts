import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreateSellerInputDto = {
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
};

export type CreateSellerOutputDto = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
  isEnable: boolean;
};

export class CreateSellerUsecase implements Usecase<
  CreateSellerInputDto,
  CreateSellerOutputDto
> {
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(sellerGateway: SellerGateway) {
    return new CreateSellerUsecase(sellerGateway);
  }

  public async execute({
    name,
    document,
    email,
    telephone,
  }: CreateSellerInputDto): Promise<CreateSellerOutputDto> {
    const existSeller = await this.sellerGateway.findByDocument(document);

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
