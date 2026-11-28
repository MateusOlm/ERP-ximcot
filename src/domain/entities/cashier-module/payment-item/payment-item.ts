import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { isoDate } from "@/domain/entities/field-format";

export type PaymentItemProps = {
  id: string;
  paymentForeignId: string;
  paymentDate: string;
  installmentPrice: number;
  isPaid: string;

  paymentMethod: PaymentMethod;
};

export default class PaymentItem {
  private static readonly applicationModuleName = cashierModuleName;
  private constructor(private props: PaymentItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    paymentForeignId: string,
    paymentDate: string,
    installmentPrice: number,
    isPaid: string,
    paymentMethod: PaymentMethod,
  ) {
    return new PaymentItem({
      id,
      paymentForeignId,
      paymentDate: isoDate(paymentDate),
      installmentPrice,
      isPaid,
      paymentMethod,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get paymentForeignId(): string {
    return this.props.paymentForeignId;
  }

  public get paymentMethod(): PaymentMethod {
    return this.props.paymentMethod;
  }

  public get paymentDate(): string {
    return this.props.paymentDate;
  }

  public get installmentPrice(): number {
    return this.props.installmentPrice;
  }

  public get isPaid(): string {
    return this.props.isPaid;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
