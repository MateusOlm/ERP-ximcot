import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { InvoiceItemGateway } from "@/domain/entities/invoice-module/invoice-item/invoice-item.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type DeleteInvoiceItemInputDto = {
  id: string;
};

export type DeleteInvoiceItemOutputDto = void;

export class DeleteInvoiceItemUsecase
  implements Usecase<DeleteInvoiceItemInputDto, DeleteInvoiceItemOutputDto>
{
  private authorizationGateway!: PermissionGateway;

  private constructor(private readonly invoiceItemGateway: InvoiceItemGateway) {}

  public static create(
    invoiceItemGateway: InvoiceItemGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new DeleteInvoiceItemUsecase(invoiceItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: DeleteInvoiceItemInputDto,
    authenticatedUsername?: string,
  ): Promise<DeleteInvoiceItemOutputDto> {
    const permission = await this.authorizationGateway.canAccessModule(
      authenticatedUsername ?? "",
      InvoiceItem.moduleName,
      "DELETE",
    );

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const deleted = await this.invoiceItemGateway.deleteInvoiceItem(id);

    if (!deleted) {
      throw new ResourceNotFoundError("Not found a invoice item with submitted id");
    }
  }
}
