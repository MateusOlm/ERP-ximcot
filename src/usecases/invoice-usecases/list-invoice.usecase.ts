import { validateListQuery } from "@/domain/list-query";
import { InvoiceListFilters } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";

export type ListInvoiceInputDto = InvoiceListFilters & {
  branchForeignId: string;
};

export type ListInvoiceOutputDto = {
  invoices: {
    id: string;
    invoiceNumber: number;
    freight_type: string | null;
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
    transporter: {
      id: string;
      name: string;
    } | null;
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
    }[];
    order: {
      id: string;
      orderNumber: number;
      operation: {
        isInput: boolean;
        id: string;
        name: string;
      };
      seller: {
        id: string;
        name: string;
      };
      client: {
        id: string;
        name: string;
      };
    } | null;
    payment: {
      id: string;
      totalValue: number;
    } | null;
  }[];
};

export class ListInvoiceUsecase
  implements Usecase<ListInvoiceInputDto, ListInvoiceOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private invoiceGateway: InvoiceGateway) {}

  public static create(
    invoiceGateway: InvoiceGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListInvoiceUsecase(invoiceGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { branchForeignId, ...filters }: ListInvoiceInputDto,
    authenticatedUsername?: string,
  ): Promise<ListInvoiceOutputDto> {
    validateListQuery(filters);
    let invoices: Invoice[];

    let permission: boolean;
    [invoices, permission] = await Promise.all([
      this.invoiceGateway.list(branchForeignId, filters),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Invoice.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(invoices);

    return output;
  }

  private presentOutput(invoices: Invoice[]): ListInvoiceOutputDto {
    return {
      invoices: invoices.map((invoice) => ({
        id: invoice.id,
        invoiceNumber: invoice.invoiceNumber,
        freight_type: invoice.freight_type,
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
        transporter: invoice.transporter ? {
          id: invoice.transporter.id,
          name: invoice.transporter.name,
        } : null,
        invoiceItems: invoice.invoiceItems.map((invoiceItem) => ({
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
        })),
        order: invoice.order
          ? {
              id: invoice.order.id,
              orderNumber: invoice.order.orderNumber,
              operation: {
                isInput: invoice.order.operation.isInput,
                id: invoice.order.operation.id,
                name: invoice.order.operation.name,
              },
              seller: {
                id: invoice.order.seller.id,
                name: invoice.order.seller.name,
              },
              client: {
                id: invoice.order.client.id,
                name: invoice.order.client.name,
              },
            }
          : null,
        payment: invoice.payment
          ? {
              id: invoice.payment.id,
              totalValue: invoice.payment.totalValue,
            }
          : null,
      })),
    };
  }
}
