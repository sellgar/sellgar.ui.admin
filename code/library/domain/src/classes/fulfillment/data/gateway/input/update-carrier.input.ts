import type { CommandInput } from './command.input.ts';

export interface UpdateCarrierInput extends CommandInput {
  expectedVersion: string;
  name: string;
  enabled: boolean;
}
