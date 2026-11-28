import { describe, expect, it } from "vitest";
import { User } from "@/domain/entities/access-module/user/user";
import { Company } from "@/domain/entities/company-module/company/company";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";

describe("entity field formats", () => {
  it("keeps only digits in documents and telephones, and normalizes email", () => {
    const user = User.create("user-1", "maria", "123.456.789-01", " MARIA@EXAMPLE.COM ", "(81) 99999-9999", "secret", [], []);
    expect(user.document).toBe("12345678901");
    expect(user.telephone).toBe("81999999999");
    expect(user.email).toBe("maria@example.com");
  });

  it("accepts only the eight-digit root for a company and a full CNPJ for a branch", () => {
    const company = Company.create("company-1", "Ximcot", "12.345.678");
    const branch = Branch.create("branch-1", "Matriz", "1", company, "12.345.678/0001-90");
    expect(company.root).toBe("12345678");
    expect(branch.document).toBe("12345678000190");
    expect(() => Company.create("company-2", "Invalid", "12345678000190")).toThrow(RangeError);
    expect(() => Branch.create("branch-2", "Invalid", "2", company, "12345678")).toThrow(RangeError);
  });

  it("stores dates as ISO strings", () => {
    const item = PaymentItem.create("item-1", "payment-1", "2026-09-19", 10, "yes", {} as any);
    expect(item.paymentDate).toBe("2026-09-19T00:00:00.000Z");
  });
});
