import type { CommandInput } from './command.input.ts';

export interface SetShopDeliveryOptionInput extends CommandInput {
  expectedVersion: string;
  name: string;
  enabled: boolean;
  sortOrder: number;
}
