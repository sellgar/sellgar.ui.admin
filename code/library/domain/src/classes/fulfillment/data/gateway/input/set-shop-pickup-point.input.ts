import type { CommandInput } from './command.input.ts';

export interface SetShopPickupPointInput extends CommandInput {
  expectedVersion: string;
  enabled: boolean;
}
