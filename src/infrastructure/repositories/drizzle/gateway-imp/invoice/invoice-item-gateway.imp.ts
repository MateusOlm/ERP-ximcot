import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { InvoiceItemGateway } from "@/domain/entities/invoice-module/invoice-item/invoice-item.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { invoiceItemsTable } from "../../schema/invoice-item.schema";
import { InvoiceItemQueryProps, mapInvoiceItem } from "./invoice-mapper";

type QueryProps = InvoiceItemQueryProps;
const invoiceItemWith = {
  deposit: { with: { branch: { with: { company: true } } } },
  product: { with: { company: true, manufactor: true, productType: true, tax: true } },
} as const;

export class InvoiceItemRepositoryDrizzle implements InvoiceItemGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new InvoiceItemRepositoryDrizzle(drizzle); }
  async save(entity: InvoiceItem): Promise<InvoiceItem> {
    await this.drizzle.insert(invoiceItemsTable).values({
      id: entity.id, invoiceForeignId: entity.invoiceForeignId,
      quantity: entity.quantity, unitPrice: entity.unitPrice, icms: entity.icms, ipi: entity.ipi,
      depositForeignId: entity.deposit.id, productForeignId: entity.product.id,
    });
    return entity;
  }
  async update(entity: InvoiceItem): Promise<InvoiceItem> {
    await this.drizzle.update(invoiceItemsTable).set({
      invoiceForeignId: entity.invoiceForeignId,
      quantity: entity.quantity, unitPrice: entity.unitPrice, icms: entity.icms, ipi: entity.ipi,
      depositForeignId: entity.deposit.id, productForeignId: entity.product.id,
    }).where(eq(invoiceItemsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<InvoiceItem[]> {
    const query = await this.drizzle.query.invoiceItemsTable.findMany({ with: invoiceItemWith });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<InvoiceItem> {
    const query = await this.drizzle.query.invoiceItemsTable.findFirst({ where: { id }, with: invoiceItemWith });
    return this.presentOutput(query);
  }
  async deleteInvoiceItem(id: string): Promise<boolean> {
    const deleted = await this.drizzle.delete(invoiceItemsTable)
      .where(eq(invoiceItemsTable.id, id))
      .returning({ id: invoiceItemsTable.id });
    return deleted.length > 0;
  }
  private presentOutput(query: QueryProps | undefined): InvoiceItem {
    if (!query) return query as never;
    return mapInvoiceItem(query);
  }
}
