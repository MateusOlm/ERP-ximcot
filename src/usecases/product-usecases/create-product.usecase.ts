import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/gateways/product.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateProductInputDto = {
  code: string;
  quantity: number;
  description: string;
  manufactorCode: string;
  manufactor: string;
  brand: string | null;
  observation: string | null;
  taxForeignId: string;
  taxConfiguration: string;
  depositForeignId: string | null;
  ncm: string;
  cest: string | null;
  productOrigin: string;
};

export type CreateProductOutputDto = {
  code: string;
  quantity: number;
  description: string;
  manufactorCode: string;
  manufactor: string;
  brand: string | null;
  observation: string | null;
  taxForeignId: string;
  taxConfiguration: string;
  depositForeignId: string | null;
  ncm: string;
  cest: string | null;
  productOrigin: string;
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
    quantity,
    description,
    manufactorCode,
    manufactor,
    brand,
    observation,
    taxForeignId,
    taxConfiguration,
    depositForeignId,
    ncm,
    cest,
    productOrigin,
  }: CreateProductInputDto): Promise<CreateProductOutputDto> {
    const newProduct = Product.create(
      undefined,
      code,
      quantity,
      description,
      manufactorCode,
      manufactor,
      brand,
      observation,
      taxForeignId,
      taxConfiguration,
      depositForeignId,
      ncm,
      cest,
      productOrigin,
    );

    await this.productGateway.save(newProduct);

    const output = this.presentOutput(newProduct);

    return output;
  }

  private presentOutput(product: Product): CreateProductOutputDto {
    const output: CreateProductOutputDto = {
      code: product.code,
      quantity: product.quantity,
      description: product.description,
      manufactorCode: product.manufactorCode,
      manufactor: product.manufactor,
      brand: product.brand,
      observation: product.observation,
      taxForeignId: product.taxForeignId,
      taxConfiguration: product.taxConfiguration,
      depositForeignId: product.depositForeignId,
      ncm: product.ncm, 
      cest: product.cest,
      productOrigin: product.productOrigin,
    };

    return output;
  }
}
