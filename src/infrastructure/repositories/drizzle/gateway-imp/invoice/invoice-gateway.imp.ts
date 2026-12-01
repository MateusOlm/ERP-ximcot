import { listPagination, searchPattern } from "../../list-pagination";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";
import { InvoiceGateway, InvoiceListFilters } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { invoicesTable } from "../../schema/invoice.schema";
import { InvoiceQueryProps, mapInvoice } from "./invoice-mapper";

type QueryProps = InvoiceQueryProps;
const productWith = { company: true, manufactor: true, productType: true, tax: true } as const;
const invoiceWith = {
  operation: true,
  partner: { with: { partnerItems: { with: { partnerType: true } } } },
  transporter: { with: { partnerItems: { with: { partnerType: true } } } },
  branch: { with: { company: true } },
  invoiceItems: {
    with: {
      deposit: { with: { branch: { with: { company: true } } } },
      product: { with: productWith },
    },
  },
  payment: {
    with: {
      paymentItems: { with: { paymentMethod: true } },
      bankAccount: { with: { branch: { with: { company: true } } } },
      branch: { with: { company: true } },
    },
  },
  order: {
    with: {
      seller: true,
      client: { with: { partnerItems: { with: { partnerType: true } } } },
      operation: true,
      deposit: { with: { branch: { with: { company: true } } } },
      branch: { with: { company: true } },
      orderItems: { with: { product: { with: productWith } } },
    },
  },
} as const;

export class InvoiceRepositoryDrizzle implements InvoiceGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new InvoiceRepositoryDrizzle(drizzle); }
  async save(entity: Invoice): Promise<Invoice> {
    await this.drizzle.insert(invoicesTable).values({
      id: entity.id,
      invoiceNumber: entity.invoiceNumber,
      freight_type: entity.freight_type,
      orderForeignId: entity.order?.id ?? null,
      operationForeignId: entity.operation.id,
      partnerForeignId: entity.operation.isInput
        ? entity.emitter.id
        : entity.addressee.id,
      transporterForeignId: entity.transporter?.id ?? null,
      branchForeignId: entity.branch.id,
    });
    return entity;
  }
  async update(entity: Invoice): Promise<Invoice> {
    await this.drizzle.update(invoicesTable).set({
      invoiceNumber: entity.invoiceNumber,
      freight_type: entity.freight_type,
      orderForeignId: entity.order?.id ?? null,
      operationForeignId: entity.operation.id,
      partnerForeignId: entity.operation.isInput
        ? entity.emitter.id
        : entity.addressee.id,
      transporterForeignId: entity.transporter?.id ?? null,
      branchForeignId: entity.branch.id,
    }).where(eq(invoicesTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string, filters: InvoiceListFilters = {}): Promise<Invoice[]> {
    const query = await this.drizzle.query.invoicesTable.findMany({
      ...listPagination(filters),
      orderBy: { id: "asc" },
      where: {
        branchForeignId,
        ...(filters.invoiceNumber !== undefined ? { invoiceNumber: filters.invoiceNumber } : {}),
        ...(filters.partnerForeignId !== undefined ? { partnerForeignId: filters.partnerForeignId } : {}),
        ...(filters.operationForeignId !== undefined ? { operationForeignId: filters.operationForeignId } : {}),
        ...(filters.transporterForeignId !== undefined ? { transporterForeignId: filters.transporterForeignId } : {}),
        ...(filters.search ? { OR: [
          { partner: { name: { ilike: searchPattern(filters.search) } } },
          ...(Number.isSafeInteger(Number(filters.search)) ? [{ invoiceNumber: Number(filters.search) }] : []),
        ] } : {}),
      },
      with: invoiceWith,
    });
    return query.map((item) => this.presentOutput(item));
  }
  async listInvoiceByProduct(productForeignId: string, branchForeignId: string): Promise<Invoice[]> {
    const query = await this.drizzle.query.invoicesTable.findMany({
      where: { branchForeignId, invoiceItems: { productForeignId } },
      with: {
        ...invoiceWith,
        invoiceItems: { ...invoiceWith.invoiceItems, where: { productForeignId } },
      },
    });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<Invoice> {
    const query = await this.drizzle.query.invoicesTable.findFirst({ where: { id }, with: invoiceWith });
    return this.presentOutput(query);
  }
  async findLastOrderNumberByBranch(branchForeignId: string): Promise<number> {
    const query = await this.drizzle.query.invoicesTable.findMany({ where: { branchForeignId } });
    return query.reduce((last, invoice) => Math.max(last, invoice.invoiceNumber), 0);
  }
  private presentOutput(query: QueryProps | undefined): Invoice {
    if (!query) return query as never;
    return mapInvoice(query);
  }
}
