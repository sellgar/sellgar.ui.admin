import type { CommandInput } from './command.input.ts';

export interface UpdateDeliveryMethodInput extends CommandInput {
  expectedVersion: string;
  name: string;
  enabled: boolean;
}
