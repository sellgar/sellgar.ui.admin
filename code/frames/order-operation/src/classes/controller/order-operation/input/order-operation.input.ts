export interface OrderOperationInput {
  reason: string;
  items: { recordUuid: string; quantity: number }[];
}
