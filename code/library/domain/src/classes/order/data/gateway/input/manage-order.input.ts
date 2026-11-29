import type { OrderCommandItemInput } from './order-command-item.input.ts';

export interface ManageOrderInput {
  kind: 'adjust' | 'reduce' | 'cancel' | 'fulfill' | 'return' | 'restock' | 'refund';
  commandId: string;
  expectedVersion: string;
  reason: string;
  items?: OrderCommandItemInput[];
}
