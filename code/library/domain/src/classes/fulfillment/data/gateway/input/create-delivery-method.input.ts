import type { CommandInput } from './command.input.ts';

export interface CreateDeliveryMethodInput extends CommandInput {
  name: string;
  enabled: boolean;
}
