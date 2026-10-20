import { InvoiceGateway } from "@/domain/entities/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { Invoice } from "@/domain/entities/invoice/invoice";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { OperationGateway } from "@/domain/entities/operation/operation.gateway";
import { ManufactorGateway } from "@/domain/entities/manufactor/manufactor.gateway";
import { transporterGateway } from "@/domain/entities/transporter/transporter.gateway";

export type UpdateInvoiceInputDto = {
  id: string;
  invoiceNumber: string;
  freight_type: string;
  operationForeignId: string;
  manufactorForeignId: string;
  transporterForeignId: string;
};

export type UpdateInvoiceOutputDto = {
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
};

export class UpdateInvoiceUsecase implements Usecase<
  UpdateInvoiceInputDto,
  UpdateInvoiceOutputDto
> {
  private constructor(
    private readonly invoiceGateway: InvoiceGateway,
    private readonly operationGateway: OperationGateway,
    private readonly manufactorGateway: ManufactorGateway,
    private readonly transporterGateway: transporterGateway,
  ) {}

  public static create(
    invoiceGateway: InvoiceGateway,
    operationGateway: OperationGateway,
    manufactorGateway: ManufactorGateway,
    transporterGateway: transporterGateway,
  ) {
    return new UpdateInvoiceUsecase(
      invoiceGateway,
      operationGateway,
      manufactorGateway,
      transporterGateway,
    );
  }

  async execute({
    id,
    invoiceNumber,
    freight_type,
    operationForeignId,
    manufactorForeignId,
    transporterForeignId,
  }: UpdateInvoiceInputDto): Promise<UpdateInvoiceOutputDto> {
    const [existInvoice, operation, manufactor, transporter] =
      await Promise.all([
        this.invoiceGateway.findById(id),
        this.operationGateway.findById(operationForeignId),
        this.manufactorGateway.findById(manufactorForeignId),
        this.transporterGateway.findById(transporterForeignId),
      ]);

    if (!existInvoice || !operation || !manufactor || !transporter) {
      throw new ResourceNotFoundError(
        "Not found a invoice or a operation or a manufactor or a transporter with submitted id",
      );
    }

    const updatedInvoice = Invoice.create(
      id,
      invoiceNumber,
      freight_type,
      operation,
      manufactor,
      transporter,
    );

    await this.invoiceGateway.save(updatedInvoice);

    const output = this.presentOutput(updatedInvoice);

    return output;
  }

  private presentOutput(invoice: Invoice): UpdateInvoiceOutputDto {
    const output: UpdateInvoiceOutputDto = {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      freight_type: invoice.freight_type,
      operation: {
        id: invoice.operation.id,
        name: invoice.operation.name,
      },
      manufactor: {
        id: invoice.manufactor.id,
        name: invoice.manufactor.name,
        document: invoice.manufactor.document,
        email: invoice.manufactor.email,
        telephone: invoice.manufactor.telephone,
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
    };

    return output;
  }
}
