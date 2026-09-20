import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateProductInputDto = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string;
  manufactor: string;
  brand: string | null;
  observation: string | null;
  taxForeignId: string;
  taxConfiguration: string;
  ncm: string;
  cest: string | null;
  productOrigin: string;
  isEnable: boolean;
};

export type UpdateProductOutputDto = {
  code: string;
  description: string;
  manufactorCode: string;
  manufactor: string;
  brand: string | null;
  observation: string | null;
  taxForeignId: string;
  taxConfiguration: string;
  ncm: string;
  cest: string | null;
  productOrigin: string;
  isEnable: boolean;
};

export class UpdateProductUsecase implements Usecase<
  UpdateProductInputDto,
  UpdateProductOutputDto
> {
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(productGateway: ProductGateway) {
    return new UpdateProductUsecase(productGateway);
  }

  public async execute({
    id,
    code,
    description,
    manufactorCode,
    manufactor,
    brand,
    observation,
    taxForeignId,
    taxConfiguration,
    ncm,
    cest,
    productOrigin,
    isEnable,
  }: UpdateProductInputDto): Promise<UpdateProductOutputDto> {

    const existProduct = await this.productGateway.findByCode(code);

    if (!existProduct) {
      throw new ResourceNotFoundError(
        "Not found a product with submitted code",
      );
    }

    const updatedProduct = Product.create(
      id,
      code,
      description,
      manufactorCode,
      manufactor,
      brand,
      observation,
      taxForeignId,
      taxConfiguration,
      ncm,
      cest,
      productOrigin,
      isEnable,
    );

    await this.productGateway.update(updatedProduct);

    const output = this.presentOutput(updatedProduct);

    return output;
  }

  private presentOutput(product: Product): UpdateProductOutputDto {
    const output: UpdateProductOutputDto = {
      code: product.code,
      description: product.description,
      manufactorCode: product.manufactorCode,
      manufactor: product.manufactor,
      brand: product.brand,
      observation: product.observation,
      taxForeignId: product.taxForeignId,
      taxConfiguration: product.taxConfiguration,
      ncm: product.ncm,
      cest: product.cest,
      productOrigin: product.productOrigin,
      isEnable: product.isEnable,
    };

    return output;
  }
}
