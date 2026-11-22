import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
export type PaymentMethodProps = {
  id: string;
  method: string;
};

export class PaymentMethod {
  private static readonly applicationModuleName = cashierModuleName;
  private constructor(private props: PaymentMethodProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    method: string,
  ) {
    return new PaymentMethod({
      id,
      method,
    });
  }

  public get id() {
    return this.props.id;
  }

  public get method() {
    return this.props.method;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
