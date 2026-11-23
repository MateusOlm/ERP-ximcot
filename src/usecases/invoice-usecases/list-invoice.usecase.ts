import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";

export type ListInvoiceInputDto = void;

export type ListInvoiceOutputDto = {
  invoices: {
    id: string;
    invoiceNumber: number;
    freight_type: string;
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
      document: string;
      email: string | null;
      telephone: string | null;
    };
    transporter: {
      id: string;
      name: string;
      companyName: string;
      document: string;
      email: string | null;
      telephone: string | null;
      cepCode: string;
      street: string;
      homeNumber: string;
      state: string;
      city: string;
      neighborhood: string;
      addressComplementInfo: string | null;
      additionalAddressInfo: string | null;
    };
    invoiceItems: {
      id: string;
      invoiceForeignId: string;
      quantity: number;
      unitPrice: number;
      icms: number;
      ipi: number;
      deposit: {
        id: string;
        name: string;
      };
      product: {
        id: string;
        code: string;
        description: string;
        manufactorCode: string;
        brand: string | null;
        observation: string | null;
        ncm: string;
        isEnable: boolean;

        manufactor: {
          id: string;
          name: string;
          document: string;
          email: string | null;
          telephone: string | null;
        };
        tax: {
          id: string;
          aliquotaIcms: number;
          aliquotaIpi: number;
          productOrigin: string;
          taxConfiguration: string;
        };
        productType: {
          id: string;
          type: string;
          isSalable: boolean;
        };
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
        telephone: string | null;
      };
      client: {
        id: string;
        name: string;
        companyName: string;
        document: string;
        email: string | null;
        telephone: string | null;
        cepCode: string;
        street: string;
        homeNumber: string;
        state: string;
        city: string;
        neighborhood: string;
        addressComplementInfo: string | null;
        additionalAddressInfo: string | null;
      };
    } | null;
    payment: {
      id: string;
      totalValue: number;
      cashierSessionForeignId: string | null;

      paymentItems: {
        id: string;
        paymentDate: string;
        installmentPrice: number;
        isPaid: string;
      }[];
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
    _input: void,
    authenticatedUsername?: string,
  ): Promise<ListInvoiceOutputDto> {
    let invoices: Invoice[];

    let permission: boolean;
    [invoices, permission] = await Promise.all([
      this.invoiceGateway.list(),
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
      invoices: invoices.map((invoice) => {
        return {
          id: invoice.id,
          invoiceNumber: invoice.invoiceNumber,
          freight_type: invoice.freight_type,
          operation: {
            id: invoice.operation.id,
            isInput: invoice.operation.isInput,
            name: invoice.operation.name,
          },
          emitter: { id: invoice.emitter.id, name: invoice.emitter.name },
          addressee: { id: invoice.addressee.id, name: invoice.addressee.name },
          partner: {
            id: invoice.externalParty.id,
            name: invoice.externalParty.name,
            document: invoice.externalParty.document,
            email: invoice.externalParty.email,
            telephone: invoice.externalParty.telephone,
          },
          transporter: {
            id: invoice.transporter.id,
            name: invoice.transporter.name,
            companyName: invoice.transporter.companyName,
            document: invoice.transporter.document,
            email: invoice.transporter.email,
            telephone: invoice.transporter.telephone,
            cepCode: invoice.transporter.cepCode,
            street: invoice.transporter.street,
            homeNumber: invoice.transporter.homeNumber,
            state: invoice.transporter.state,
            city: invoice.transporter.city,
            neighborhood: invoice.transporter.neighborhood,
            addressComplementInfo: invoice.transporter.addressComplementInfo,
            additionalAddressInfo: invoice.transporter.additionalAddressInfo,
          },
          invoiceItems: invoice.invoiceItems.map((invoiceItem) => {
            return {
              id: invoiceItem.id,
              invoiceForeignId: invoiceItem.invoiceForeignId,
              quantity: invoiceItem.quantity,
              unitPrice: invoiceItem.unitPrice,
              icms: invoiceItem.icms,
              ipi: invoiceItem.ipi,
              deposit: {
                id: invoiceItem.deposit.id,
                name: invoiceItem.deposit.name,
              },
              product: {
                id: invoiceItem.product.id,
                code: invoiceItem.product.code,
                description: invoiceItem.product.description,
                manufactorCode: invoiceItem.product.manufactorCode,
                brand: invoiceItem.product.brand,
                observation: invoiceItem.product.observation,
                ncm: invoiceItem.product.ncm,
                isEnable: invoiceItem.product.isEnable,
                manufactor: {
                  id: invoiceItem.product.manufactor.id,
                  name: invoiceItem.product.manufactor.name,
                  document: invoiceItem.product.manufactor.document,
                  email: invoiceItem.product.manufactor.email,
                  telephone: invoiceItem.product.manufactor.telephone,
                },
                tax: {
                  id: invoiceItem.product.tax.id,
                  aliquotaIcms: invoiceItem.product.tax.aliquotaIcms,
                  aliquotaIpi: invoiceItem.product.tax.aliquotaIpi,
                  productOrigin: invoiceItem.product.tax.productOrigin,
                  taxConfiguration: invoiceItem.product.tax.taxConfiguration,
                },
                productType: {
                  id: invoiceItem.product.productType.id,
                  type: invoiceItem.product.productType.type,
                  isSalable: invoiceItem.product.productType.isSalable,
                },
              },
            };
          }),
          order: invoice.order
            ? {
                id: invoice.order.id,
                orderNumber: invoice.order.orderNumber,
                operation: {
                  id: invoice.order.operation.id,
                  name: invoice.order.operation.name,
                  isInput: invoice.order.operation.isInput,
                },
                seller: {
                  id: invoice.order.seller.id,
                  name: invoice.order.seller.name,
                  telephone: invoice.order.seller.telephone,
                },
                client: {
                  id: invoice.order.client.id,
                  name: invoice.order.client.name,
                  companyName: invoice.order.client.companyName,
                  document: invoice.order.client.document,
                  email: invoice.order.client.email,
                  telephone: invoice.order.client.telephone,
                  cepCode: invoice.order.client.cepCode,
                  street: invoice.order.client.street,
                  homeNumber: invoice.order.client.homeNumber,
                  state: invoice.order.client.state,
                  city: invoice.order.client.city,
                  neighborhood: invoice.order.client.neighborhood,
                  addressComplementInfo:
                    invoice.order.client.addressComplementInfo,
                  additionalAddressInfo:
                    invoice.order.client.additionalAddressInfo,
                },
              }
            : null,
          payment: invoice.payment
            ? {
                id: invoice.payment.id,
                totalValue: invoice.payment.totalValue,
                cashierSessionForeignId:
                  invoice.payment.cashierSessionForeignId,
                paymentItems: invoice.payment.paymentItems.map(
                  (paymentItem) => ({
                    id: paymentItem.id,
                    paymentDate: paymentItem.paymentDate,
                    installmentPrice: paymentItem.installmentPrice,
                    isPaid: paymentItem.isPaid,
                  }),
                ),
              }
            : null,
        };
      }),
    };
  }
}
