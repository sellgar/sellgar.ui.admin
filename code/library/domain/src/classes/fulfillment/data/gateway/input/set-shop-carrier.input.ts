import type { CommandInput } from './command.input.ts';

export interface SetShopCarrierInput extends CommandInput {
  expectedVersion: string;
  enabled: boolean;
}
