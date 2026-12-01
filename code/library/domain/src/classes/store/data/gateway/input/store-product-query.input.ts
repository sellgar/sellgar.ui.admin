export interface StoreProductQueryInput {
  limit?: number;
  nextToken?: string;
  search?: string;
  sortBy?: 'name' | 'price' | 'createdAt' | 'updatedAt';
  sortDirection?: 'asc' | 'desc';
}
