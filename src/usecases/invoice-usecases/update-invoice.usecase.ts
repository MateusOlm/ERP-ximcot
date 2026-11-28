import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { OrderGateway } from "@/domain/entities/order-module/order/order.gateway";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";

export type UpdateInvoiceInputDto = {
  id: string;
  invoiceNumber: number;
  freight_type?: string | null;
  operationForeignId: string;
  partnerForeignId: string;
  transporterForeignId?: string | null;
  branchForeignId: string;
  orderForeignId: string | null;
  paymentForeignId: string | null;
};

export type UpdateInvoiceOutputDto = {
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
  } | null;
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
};

export class UpdateInvoiceUsecase
  implements Usecase<UpdateInvoiceInputDto, UpdateInvoiceOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly invoiceGateway: InvoiceGateway,
    private readonly operationGateway: OperationGateway,
    private readonly partnerGateway: PartnerGateway,
    private readonly branchGateway: BranchGateway,
    private readonly orderGateway: OrderGateway,
    private readonly paymentGateway: PaymentGateway,
  ) {}

  public static create(
    invoiceGateway: InvoiceGateway,
    operationGateway: OperationGateway,
    partnerGateway: PartnerGateway,
    branchGateway: BranchGateway,
    orderGateway: OrderGateway,
    paymentGateway: PaymentGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateInvoiceUsecase(
      invoiceGateway,
      operationGateway,
      partnerGateway,
      branchGateway,
      orderGateway,
      paymentGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      id,
      invoiceNumber,
      freight_type = null,
      operationForeignId,
      partnerForeignId,
      transporterForeignId = null,
      branchForeignId,
      orderForeignId,
      paymentForeignId,
    }: UpdateInvoiceInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateInvoiceOutputDto> {
    const [existInvoice, operation, partner, transporter, branch, permission] =
      await Promise.all([
        this.invoiceGateway.findById(id),
        this.operationGateway.findById(operationForeignId),
        this.partnerGateway.findById(partnerForeignId),
        transporterForeignId ? this.partnerGateway.findById(transporterForeignId) : null,
        this.branchGateway.findById(branchForeignId),
        this.authorizationGateway.canAccessModule(
          authenticatedUsername ?? "",
          Invoice.moduleName,
          "PUT",
        ),
      ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existInvoice || !operation || !partner || (transporterForeignId && !transporter) || !branch) {
      throw new ResourceNotFoundError(
        "Not found a operation or a partner or a transporte or a branch with submitted id",
      );
    }

    let isInputOperation: boolean = operation.isInput;

    let transporterTypes = transporter?.partnerItems
      .filter((partnerItem) => partnerItem.isEnable)
      .map((partnerItem) => partnerItem.partnerType.name);

    let partnerTypes = partner.partnerItems
      .filter((partnerItem) => partnerItem.isEnable)
      .map((partnerItem) => partnerItem.partnerType.name);

    if (transporter && !transporterTypes?.includes("TRANSPORTER")) {
      throw new IllegalOperationError(
        "Invalid operation. The submitted partner is not a transporter",
      );
    }

    if (isInputOperation && !partnerTypes.includes("MANUFACTOR")) {
      throw new IllegalOperationError(
        "Invalid operation. The submitted partner is not a manufactor",
      );
    }

    if (!isInputOperation && !partnerTypes.includes("CLIENT")) {
      throw new IllegalOperationError(
        "Invalid operation. The submitted partner is not a client",
      );
    }

    let newInvoice: Invoice;

    if (isInputOperation) {
      newInvoice = Invoice.create(
        id,
        invoiceNumber,
        freight_type,
        operation,
        null,
        partner,
        branch,
        transporter,
        existInvoice.invoiceItems,
        null,
        branch,
      );
    } else {
      if (!orderForeignId) {
        throw new IllegalOperationError("The order must not be null");
      }

      const [order, payment] = await Promise.all([
        this.orderGateway.findById(orderForeignId, branchForeignId),
        paymentForeignId
          ? this.paymentGateway.findById(paymentForeignId)
          : Promise.resolve(null),
      ]);

      if (!order || (paymentForeignId && !payment)) {
        throw new ResourceNotFoundError(
          "Not found a order or a payment with submitted id",
        );
      }

      newInvoice = Invoice.create(
        id,
        invoiceNumber,
        freight_type,
        operation,
        order,
        branch,
        partner,
        transporter,
        existInvoice.invoiceItems,
        payment,
        branch,
      );
    }

    await this.invoiceGateway.update(newInvoice);

    const output = this.presentOutput(newInvoice);

    return output;
  }

  private presentOutput(invoice: Invoice): UpdateInvoiceOutputDto {
    const output: UpdateInvoiceOutputDto = {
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
      transporter: invoice.transporter ? {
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
      } : null,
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
            manufactor: invoiceItem.product.manufactor ? {
              id: invoiceItem.product.manufactor.id,
              name: invoiceItem.product.manufactor.name,
              document: invoiceItem.product.manufactor.document,
              email: invoiceItem.product.manufactor.email,
              telephone: invoiceItem.product.manufactor.telephone,
            } : null,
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
            cashierSessionForeignId: invoice.payment.cashierSessionForeignId,
            paymentItems: invoice.payment.paymentItems.map((paymentItem) => ({
              id: paymentItem.id,
              paymentDate: paymentItem.paymentDate,
              installmentPrice: paymentItem.installmentPrice,
              isPaid: paymentItem.isPaid,
            })),
          }
        : null,
    };

    return output;
  }
}
