import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { ManufactorGateway } from "@/domain/entities/partner-module/partner/manufactor/manufactor.gateway";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreateProductInputDto = {
  code: string;
  description: string;
  manufactorCode?: string | null;
  brand: string | null;
  observation: string | null;
  ncm?: string | null;
  manufactorForeignId?: string | null;
  productTypeForeignId: string;
  companyForeignId: string;
};

export type CreateProductOutputDto = {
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

export class CreateProductUsecase
  implements Usecase<CreateProductInputDto, CreateProductOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly productGateway: ProductGateway,
    private readonly manufactorGateway: ManufactorGateway,
    private readonly productTypeGateway: ProductTypeGateway,
    private readonly companyGateway: CompanyGateway,
  ) {}

  public static create(
    productGateway: ProductGateway,
    manufactorGateway: ManufactorGateway,
    productTypeGateway: ProductTypeGateway,
    companyGateway: CompanyGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateProductUsecase(
      productGateway,
      manufactorGateway,
      productTypeGateway,
      companyGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      code,
      description,
      manufactorCode = null,
      brand,
      observation,
      ncm = null,
      manufactorForeignId = null,
      productTypeForeignId,
      companyForeignId,
    }: CreateProductInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateProductOutputDto> {
    const [existProduct, manufactor, productType, company, permission] =
      await Promise.all([
        this.productGateway.findByCode(code, companyForeignId),
        manufactorForeignId ? this.manufactorGateway.findById(manufactorForeignId) : null,
        this.productTypeGateway.findById(productTypeForeignId),
        this.companyGateway.findById(companyForeignId),
        this.authorizationGateway.canAccessModule(
          authenticatedUsername ?? "",
          Product.moduleName,
          "POST",
        ),
      ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if ((manufactorForeignId && !manufactor) || !productType || !company) {
      throw new ResourceNotFoundError(
        "Not found a manufactor or a product type or company with submitted id",
      );
    }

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
      brand,
      observation,
      ncm,
      true,
      manufactor,
      null,
      productType,
      company,
    );

    await this.productGateway.save(newProduct);

    const output = this.presentOutput(newProduct);

    return output;
  }

  private presentOutput(product: Product): CreateProductOutputDto {
    const output: CreateProductOutputDto = {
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
      tax: null,
      productType: {
        id: product.productType.id,
        type: product.productType.type,
        isSalable: product.productType.isSalable,
      },
    };

    return output;
  }
}
