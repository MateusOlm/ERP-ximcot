import { ProductType } from "@/domain/entities/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-type/product-type.gateway";
import { Usecase } from "@/usecases/usecases";

export type FindProductTypeByIdInputDTO = {
  id: string;
};

export type FindProductTypeByIdOutputDTO = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class FindProductTypeByIdUsecase implements Usecase<
  FindProductTypeByIdInputDTO,
  FindProductTypeByIdOutputDTO
> {
  private constructor(private readonly productTypeGateway: ProductTypeGateway) {}

  public static create(productTypeGateway: ProductTypeGateway) {
    return new FindProductTypeByIdUsecase(productTypeGateway);
  }

  public async execute({
    id,
  }: FindProductTypeByIdInputDTO): Promise<FindProductTypeByIdOutputDTO> {
    let productType: ProductType;

    productType = await this.productTypeGateway.findById(id);

    const output = this.presentOutput(productType);

    return output;
  }

  private presentOutput(productType: ProductType): FindProductTypeByIdOutputDTO {
    const output: FindProductTypeByIdOutputDTO = {
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable
    };

    return output;
  }
}
