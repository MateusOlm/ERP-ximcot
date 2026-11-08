import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListProductTypeInputDTO = void;

export type ListProductTypeOutputDTO = {
  productTypes: {
    id: string;
    type: string;
    isSalable: boolean;
  }[];
};

export class ListProductTypeUsecase implements Usecase<
  ListProductTypeInputDTO,
  ListProductTypeOutputDTO
> {
  private constructor(
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(productTypeGateway: ProductTypeGateway) {
    return new ListProductTypeUsecase(productTypeGateway);
  }

  public async execute(input: void): Promise<ListProductTypeOutputDTO> {
    let paymentTypes: ProductType[];

    paymentTypes = await this.productTypeGateway.list();

    const output = this.presentOutput(paymentTypes);

    return output;
  }

  private presentOutput(productTypes: ProductType[]): ListProductTypeOutputDTO {
    return {
      productTypes: productTypes.map((productType) => {
        return {
          id: productType.id,
          type: productType.type,
          isSalable: productType.isSalable
        };
      }),
    };
  }
}
