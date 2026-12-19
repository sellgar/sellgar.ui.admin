import type { CommandInput } from './command.input.ts';

export interface CreatePickupPointInput extends CommandInput {
  addressUuid: string;
  name: string;
  instructions?: string | null;
  enabled: boolean;
}
