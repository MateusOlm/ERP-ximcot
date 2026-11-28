export type ListQuery = {
  search?: string;
  page?: number;
  size?: number;
  limit?: number;
};

export function validateListQuery(query: ListQuery & { dateFrom?: string; dateTo?: string }) {
  for (const [name, value] of Object.entries({ page: query.page, size: query.size, limit: query.limit })) {
    if (value !== undefined && (!Number.isSafeInteger(value) || value < 1 || (name !== "page" && value > 100))) {
      throw new RangeError(`${name} must be a positive integer${name !== "page" ? " up to 100" : ""}`);
    }
  }
  if (query.size !== undefined && query.limit !== undefined && query.size !== query.limit) {
    throw new RangeError("size and limit must match when both are provided");
  }
  for (const value of [query.dateFrom, query.dateTo]) {
    if (value !== undefined && Number.isNaN(Date.parse(value))) throw new RangeError("Invalid date filter");
  }
  if (query.dateFrom && query.dateTo && Date.parse(query.dateFrom) > Date.parse(query.dateTo)) {
    throw new RangeError("dateFrom must not be after dateTo");
  }
  if (!Number.isSafeInteger(((query.page ?? 1) - 1) * (query.size ?? query.limit ?? 20))) {
    throw new RangeError("Pagination offset is too large");
  }
}
