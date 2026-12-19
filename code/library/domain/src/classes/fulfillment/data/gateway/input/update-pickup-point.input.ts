import type { CreatePickupPointInput } from './create-pickup-point.input.ts';

export interface UpdatePickupPointInput extends CreatePickupPointInput {
  expectedVersion: string;
}
