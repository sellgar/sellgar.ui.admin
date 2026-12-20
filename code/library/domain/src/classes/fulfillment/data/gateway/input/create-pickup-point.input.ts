import type { CommandInput } from './command.input.ts';

export interface CreatePickupPointInput extends CommandInput {
  name: string;
  address: string;
  instructions?: string | null;
  enabled: boolean;
}
