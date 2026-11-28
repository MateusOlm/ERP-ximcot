import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";

export type ListInvoiceByProductInputDto = {
  productForeignId: string;
  branchForeignId: string;
};

export type ListInvoiceByProductOutputDto = {
  invoices: {
    id: string;
    invoiceNumber: number;
    operation: {
      isInput: boolean;
      id: string;
      name: string;
    };
    emitter: { id: string; name: string };
    addressee: { id: string; name: string };
    partner: {
      id: string;
      name: string;
    };
    invoiceItems: {
      id: string;
      invoiceForeignId: string;
      quantity: number;
      unitPrice: number;
      deposit: {
        id: string;
        name: string;
      };
      product: {
        id: string;
        code: string;
        description: string;

        manufactor: {
          id: string;
          name: string;
        } | null;
      };
    };
  }[];
};

export class ListInvoiceByProductUsecase
  implements
    Usecase<ListInvoiceByProductInputDto, ListInvoiceByProductOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private invoiceGateway: InvoiceGateway) {}

  public static create(
    invoiceGateway: InvoiceGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListInvoiceByProductUsecase(invoiceGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { productForeignId, branchForeignId }: ListInvoiceByProductInputDto,
    authenticatedUsername?: string,
  ): Promise<ListInvoiceByProductOutputDto> {
    let invoices: Invoice[];

    let permission: boolean;
    [invoices, permission] = await Promise.all([
      this.invoiceGateway.listInvoiceByProduct(
        productForeignId,
        branchForeignId,
      ),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Invoice.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(invoices, productForeignId);

    return output;
  }

  private presentOutput(
    invoices: Invoice[],
    productForeignId: string,
  ): ListInvoiceByProductOutputDto {
    return {
      invoices: invoices.flatMap((invoice) =>
        invoice.invoiceItems
          .filter((item) => item.product.id === productForeignId)
          .map((invoiceItem) => ({
            id: invoice.id,
            invoiceNumber: invoice.invoiceNumber,
            operation: {
              isInput: invoice.operation.isInput,
              id: invoice.operation.id,
              name: invoice.operation.name,
            },
            emitter: {
              id: invoice.emitter.id,
              name: invoice.emitter.name,
            },
            addressee: {
              id: invoice.addressee.id,
              name: invoice.addressee.name,
            },
            partner: {
              id: invoice.externalParty.id,
              name: invoice.externalParty.name,
            },
            invoiceItems: {
              id: invoiceItem.id,
              invoiceForeignId: invoiceItem.invoiceForeignId,
              quantity: invoiceItem.quantity,
              unitPrice: invoiceItem.unitPrice,
              deposit: {
                id: invoiceItem.deposit.id,
                name: invoiceItem.deposit.name,
              },
              product: {
                id: invoiceItem.product.id,
                code: invoiceItem.product.code,
                description: invoiceItem.product.description,
                manufactor: invoiceItem.product.manufactor ? {
                  id: invoiceItem.product.manufactor.id,
                  name: invoiceItem.product.manufactor.name,
                } : null,
              },
            },
          })),
      ),
    };
  }
}
