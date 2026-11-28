import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ManufactorGateway } from "@/domain/entities/partner-module/partner/manufactor/manufactor.gateway";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateProductInputDto = {
  id: string;
  code: string;
  description: string;
  manufactorCode?: string | null;
  brand: string | null;
  observation: string | null;
  ncm?: string | null;
  isEnable: boolean;
  manufactorForeignId?: string | null;
  productTypeForeignId: string;
  companyForeignId: string;
};

export type UpdateProductOutputDto = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string | null;
  brand: string | null;
  observation: string | null;
  ncm: string | null;
  isEnable: boolean;

  manufactor: {
    id: string;
    name: string;
    document: string;
    email: string | null;
    telephone: string | null;
  } | null;
  tax: {
    id: string;
    aliquotaIcms: number;
    aliquotaIpi: number;
    productOrigin: string;
    taxConfiguration: string;
  } | null;
  productType: {
    id: string;
    type: string;
    isSalable: boolean;
  };
};

export class UpdateProductUsecase
  implements Usecase<UpdateProductInputDto, UpdateProductOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly productGateway: ProductGateway,
    private readonly manufactorGateway: ManufactorGateway,
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(
    productGateway: ProductGateway,
    manufactorGateway: ManufactorGateway,
    productTypeGateway: ProductTypeGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateProductUsecase(
      productGateway,
      manufactorGateway,
      productTypeGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      id,
      code,
      manufactorCode = null,
      description,
      brand,
      observation,
      ncm = null,
      isEnable,
      manufactorForeignId = null,
      productTypeForeignId,
      companyForeignId,
    }: UpdateProductInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateProductOutputDto> {
    const [existProduct, manufactor, productType, permission] =
      await Promise.all([
        this.productGateway.findByCode(code, companyForeignId),
        manufactorForeignId ? this.manufactorGateway.findById(manufactorForeignId) : null,
        this.productTypeGateway.findById(productTypeForeignId),
        this.authorizationGateway.canAccessModule(
          authenticatedUsername ?? "",
          Product.moduleName,
          "PUT",
        ),
      ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
      brand,
      observation,
      ncm,
      isEnable,
      manufactor,
      existProduct.optionalTax,
      productType,
      existProduct.company,
    );

    await this.productGateway.update(updatedProduct);

    const output = this.presentOutput(updatedProduct);

    return output;
  }

  private presentOutput(product: Product): UpdateProductOutputDto {
    const output: UpdateProductOutputDto = {
      id: product.id,
      code: product.code,
      description: product.description,
      manufactorCode: product.manufactorCode,
      brand: product.brand,
      observation: product.observation,
      ncm: product.ncm,
      isEnable: product.isEnable,
      manufactor: product.manufactor ? {
        id: product.manufactor.id,
        name: product.manufactor.name,
        document: product.manufactor.document,
        email: product.manufactor.email,
        telephone: product.manufactor.telephone,
      } : null,
      tax: product.optionalTax
        ? {
            id: product.optionalTax.id,
            aliquotaIcms: product.optionalTax.aliquotaIcms,
            aliquotaIpi: product.optionalTax.aliquotaIpi,
            productOrigin: product.optionalTax.productOrigin,
            taxConfiguration: product.optionalTax.taxConfiguration,
          }
        : null,
      productType: {
        id: product.productType.id,
        type: product.productType.type,
        isSalable: product.productType.isSalable,
      },
    };

    return output;
  }
}
