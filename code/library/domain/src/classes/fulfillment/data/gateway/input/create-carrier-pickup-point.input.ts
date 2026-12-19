import type { CommandInput } from './command.input.ts';

export interface CreateCarrierPickupPointInput extends CommandInput {
  code: string;
  name: string;
  address: string;
  instructions?: string | null;
  enabled: boolean;
}
