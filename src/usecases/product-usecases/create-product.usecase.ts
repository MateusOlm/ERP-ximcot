import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreateProductInputDto = {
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
};

export type CreateProductOutputDto = {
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

export class CreateProductUsecase implements Usecase<
  CreateProductInputDto,
  CreateProductOutputDto
> {
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(productGateway: ProductGateway) {
    return new CreateProductUsecase(productGateway);
  }

  public async execute({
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
  }: CreateProductInputDto): Promise<CreateProductOutputDto> {
    const existProduct = await this.productGateway.findByCode(code);

    if (existProduct) {
      throw new ResourceAlreadyExistError(
        "Already exists a product with the submitted code",
      );
    }

    const newProduct = Product.create(
      undefined,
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
      true,
    );

    await this.productGateway.save(newProduct);

    const output = this.presentOutput(newProduct);

    return output;
  }

  private presentOutput(product: Product): CreateProductOutputDto {
    const output: CreateProductOutputDto = {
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
