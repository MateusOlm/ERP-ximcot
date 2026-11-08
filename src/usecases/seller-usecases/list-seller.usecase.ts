import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListSellerInputDTO = void;

export type ListSellerOutputDTO = {
  sellers: {
    id: string;
    name: string;
    document: string;
    email: string | null;
    telephone: string | null;
    isEnable: boolean;
  }[];
};

export class ListSellerUsecase implements Usecase<
  ListSellerInputDTO,
  ListSellerOutputDTO
> {
  private constructor(private readonly sellerGateway: SellerGateway) {}

  public static create(sellerGateway: SellerGateway) {
    return new ListSellerUsecase(sellerGateway);
  }

  public async execute(): Promise<ListSellerOutputDTO> {
    let sellers: Seller[];

    sellers = await this.sellerGateway.list();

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
          isEnable: seller.isEnable
        };
      }),
    };
  }
}
