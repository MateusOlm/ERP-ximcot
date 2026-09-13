import { Product } from "@/domain/entities/product/product";
import { ProductGateway } from "@/domain/entities/product/product.gateway";
import { Usecase } from "@/usecases/usecases";

export type FindProductByCodeInputDTO = {
  code: string;
};

export type FindProductByCodeOutputDTO = {
  code: string;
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
  isEnable: boolean;
};

export class FindProductByCodeUsecase implements Usecase<
  FindProductByCodeInputDTO,
  FindProductByCodeOutputDTO
> {
  private constructor(private readonly productGateway: ProductGateway) {}

  public static create(productGateway: ProductGateway) {
    return new FindProductByCodeUsecase(productGateway);
  }

  public async execute({
    code,
  }: FindProductByCodeInputDTO): Promise<FindProductByCodeOutputDTO> {
    let product: Product;

    product = await this.productGateway.findByCode(code);

    const output = this.presentOutput(product);

    return output;
  }

  private presentOutput(product: Product): FindProductByCodeOutputDTO {
    const output: FindProductByCodeOutputDTO = {
      code: product.code,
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
      isEnable: product.isEnable,
    };

    return output;
  }
}
