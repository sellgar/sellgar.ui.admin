import type { CommandInput } from './command.input.ts';

export interface CreateCarrierInput extends CommandInput {
  code: string;
  name: string;
  enabled: boolean;
}
