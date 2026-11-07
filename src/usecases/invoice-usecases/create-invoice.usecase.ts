import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice/invoice";
import { OperationGateway } from "@/domain/entities/operation/operation.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { InvoicePartnerGateway } from "@/domain/entities/invoice-partners/invoice-partners.gateway";
import { PartnerGateway } from "@/domain/entities/partner/partner.gateway";
import { InvoicePartner } from "@/domain/entities/invoice-partners/invoice-partners";
import { BranchGateway } from "@/domain/entities/branch/branch.gateway";
import { IllegalOperationError } from "@/domain/errors/global-errors/illegal-operation-error";
import { OrderGateway } from "@/domain/entities/order/order.gateway";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";

export type CreateInvoiceInputDto = {
  invoiceNumber: string;
  freight_type: string;
  operationForeignId: string;
  partnerForeignId: string;
  transporterForeignId: string;
  branchForeignId: string;
  orderForeignId: string | null;
  paymentForeignId: string | null;
};

export type CreateInvoiceOutputDto = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  operation: {
    id: string;
    name: string;
  };
  manufactor: {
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
    orderNumber: number;
    operation: {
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
    instant: string;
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

export class CreateInvoiceUsecase implements Usecase<
  CreateInvoiceInputDto,
  CreateInvoiceOutputDto
> {
  private constructor(
    private readonly invoiceGateway: InvoiceGateway,
    private readonly operationGateway: OperationGateway,
    private readonly invoicePartnerGateway: InvoicePartnerGateway,
    private readonly partnerGateway: PartnerGateway,
    private readonly branchGateway: BranchGateway,
    private readonly orderGateway: OrderGateway,
    private readonly paymentGateway: PaymentGateway,
  ) {}

  public static create(
    invoiceGateway: InvoiceGateway,
    operationGateway: OperationGateway,
    InvoicePartnerGateway: InvoicePartnerGateway,
    partnerGateway: PartnerGateway,
    branchGateway: BranchGateway,
    orderGateway: OrderGateway,
    paymentGateway: PaymentGateway,
  ) {
    return new CreateInvoiceUsecase(
      invoiceGateway,
      operationGateway,
      InvoicePartnerGateway,
      partnerGateway,
      branchGateway,
      orderGateway,
      paymentGateway,
    );
  }

  async execute({
    invoiceNumber,
    freight_type,
    operationForeignId,
    partnerForeignId,
    transporterForeignId,
    branchForeignId,
    orderForeignId,
    paymentForeignId,
  }: CreateInvoiceInputDto): Promise<CreateInvoiceOutputDto> {
    const [operation, partner, transporter, branch] = await Promise.all([
      this.operationGateway.findById(operationForeignId),
      this.partnerGateway.findById(partnerForeignId),
      this.partnerGateway.findById(transporterForeignId),
      this.branchGateway.findById(branchForeignId),
    ]);

    if (!operation || !partner || !transporter || !branch) {
      throw new ResourceNotFoundError(
        "Not found a operation or a partner or a transporte or a branch with submitted id",
      );
    }

    let isInputOperation: boolean = operation.isInput;

    let transporterTypes = transporter.partnerItems.map(
      (partnerItem) => partnerItem.partnerType.name,
    );

    let partnerTypes = partner.partnerItems.map(
      (partnerItem) => partnerItem.partnerType.name,
    );

    if (!transporterTypes.includes("TRANSPORTER")) {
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
        undefined,
        invoiceNumber,
        freight_type,
        operation,
        null,
        partner,
        transporter,
        [],
        null,
        branch,
      );
    } else {
      if (!orderForeignId || !paymentForeignId) {
        throw new IllegalOperationError(
          "The order or payment not must be null",
        );
      }

      const [order, payment] = await Promise.all([
        this.orderGateway.findById(orderForeignId, branchForeignId),
        this.paymentGateway.findById(paymentForeignId),
      ]);

      if (!order || !payment) {
        throw new ResourceNotFoundError(
          "Not found a order or a payment with submitted id",
        );
      }

      newInvoice = Invoice.create(
        undefined,
        invoiceNumber,
        freight_type,
        operation,
        order,
        partner,
        transporter,
        [],
        payment,
        branch,
      );
    }

    await this.invoiceGateway.save(newInvoice);

    const partnerInvoicePartner = InvoicePartner.create(
      undefined,
      newInvoice.id,
      partner,
    );

    const transporterInvoicePartner = InvoicePartner.create(
      undefined,
      newInvoice.id,
      transporter,
    );

    await Promise.all([
      this.invoicePartnerGateway.save(partnerInvoicePartner),
      this.invoicePartnerGateway.save(transporterInvoicePartner),
    ]);

    const output = this.presentOutput(newInvoice);

    return output;
  }

  private presentOutput(invoice: Invoice): CreateInvoiceOutputDto {
    const output: CreateInvoiceOutputDto = {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      freight_type: invoice.freight_type,
      operation: {
        id: invoice.operation.id,
        name: invoice.operation.name,
      },
      manufactor: {
        id: invoice.partner.id,
        name: invoice.partner.name,
        document: invoice.partner.document,
        email: invoice.partner.email,
        telephone: invoice.partner.telephone,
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
      order: invoice.order ? {
        orderNumber: invoice.order.orderNumber,
        operation: invoice.order.operation,
        seller: invoice.order.seller,
        client: invoice.order.client
      } : null,
      payment: invoice.payment ? {
        instant: invoice.payment.instant,
        totalValue: invoice.payment.totalValue,
        cashierSessionForeignId: invoice.payment.cashierSessionForeignId,
        paymentItems: invoice.payment.paymentItems
      } : null,
    };

    return output;
  }
}
