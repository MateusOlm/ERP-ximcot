import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateProductTypeInputDto = {
  type: string;
  isSalable: boolean;
};

export type CreateProductTypeOutputDto = {
  id: string;
  type: string;
  isSalable: boolean;
};

export class CreateProductTypeUsecase implements Usecase<
  CreateProductTypeInputDto,
  CreateProductTypeOutputDto
> {
  private constructor(private readonly productTypeGateway: ProductTypeGateway) {}

  public static create(productTypeGateway: ProductTypeGateway) {
    return new CreateProductTypeUsecase(productTypeGateway);
  }

  public async execute({
    type,
    isSalable
  }: CreateProductTypeInputDto): Promise<CreateProductTypeOutputDto> {
    const newProductType = ProductType.create(
      undefined,
      type,
      isSalable
    );

    await this.productTypeGateway.save(newProductType);

    const output = this.presentOutput(newProductType);

    return output;
  }

  private presentOutput(productType: ProductType): CreateProductTypeOutputDto {
    const output: CreateProductTypeOutputDto = {
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable
    };

    return output;
  }
}
