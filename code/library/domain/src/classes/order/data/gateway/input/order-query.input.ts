export interface OrderQueryInput {
  search?: string;
  status?: string;
  shopUuid?: string;
  limit?: number;
  nextToken?: string;
}
