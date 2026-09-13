import { ProductType } from "@/domain/entities/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-type/product-type.gateway";
import { Usecase } from "@/usecases/usecases";

export type UpdateProductTypeInputDto = {
  id: string;
  type: string;
  isSalable: boolean;
};

export type UpdateProductTypeOutputDto = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class UpdateProductTypeUsecase implements Usecase<
  UpdateProductTypeInputDto,
  UpdateProductTypeOutputDto
> {
  private constructor(private readonly productTypeGateway: ProductTypeGateway) {}

  public static create(productTypeGateway: ProductTypeGateway) {
    return new UpdateProductTypeUsecase(productTypeGateway);
  }

  public async execute({
    id,
    type,
    isSalable
  }: UpdateProductTypeInputDto): Promise<UpdateProductTypeOutputDto> {
    const updatedProductType = ProductType.create(
      id,
      type,
      isSalable
    );

    await this.productTypeGateway.update(updatedProductType);

    const output = this.presentOutput(updatedProductType);

    return output;
  }

  private presentOutput(productType: ProductType): UpdateProductTypeOutputDto {
    const output: UpdateProductTypeOutputDto = {
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable
    };

    return output;
  }
}
