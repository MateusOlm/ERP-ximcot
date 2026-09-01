import { Tax } from "@/domain/entities/tax/tax";
import { TaxGateway } from "@/domain/entities/tax/tax.gateway";

export class InMemoryTaxDb implements TaxGateway {
  private constructor(private props: Tax[]) {}

  public static create(startTaxDb: Tax[] = []) {
    return new InMemoryTaxDb(startTaxDb);
  }

  async save(tax: Tax): Promise<Tax> {
    await Promise.resolve(() => {
      this.props.push(tax);
    });

    return tax;
  }

  async update(tax: Tax): Promise<Tax> {
    await Promise.resolve(() => {
      this.props.filter((currentTax, index) => {
        if (currentTax.id == tax.id) {
          this.props[index] = tax;
        }
      });
    });

    return tax;
  }

  async list(): Promise<Tax[]> {
    return await Promise.resolve(this.props);
  }

  async listById(id: string): Promise<Tax> {
    const [tax] = await Promise.resolve(
      this.props.filter((currentTax) => currentTax.id == id),
    );

    return tax;
  }
}
