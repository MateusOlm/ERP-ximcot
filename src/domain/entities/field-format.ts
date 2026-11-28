export function digitsOnly(value: string, field: string): string {
  const digits = value.replace(/\D/g, "");
  if (!digits) throw new RangeError(`${field} must contain digits`);
  return digits;
}

export function optionalDigits(value: string | null, field: string): string | null {
  return value === null ? null : digitsOnly(value, field);
}

export function cnpjRoot(value: string): string {
  const digits = digitsOnly(value, "CNPJ root");
  if (digits.length !== 8) throw new RangeError("CNPJ root must have 8 digits");
  return digits;
}

export function fullCnpj(value: string): string {
  const digits = digitsOnly(value, "CNPJ");
  if (digits.length !== 14) throw new RangeError("CNPJ must have 14 digits");
  return digits;
}

export function optionalEmail(value: string | null): string | null {
  if (value === null) return null;
  const email = value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new RangeError("Invalid email");
  }
  return email;
}

export function isoDate(value: string): string {
  const date = /^\d{13}$/.test(value) ? new Date(Number(value)) : new Date(value);
  if (Number.isNaN(date.getTime())) throw new RangeError("Invalid date");
  return date.toISOString();
}

export function optionalIsoDate(value: string | null): string | null {
  return value === null ? null : isoDate(value);
}
