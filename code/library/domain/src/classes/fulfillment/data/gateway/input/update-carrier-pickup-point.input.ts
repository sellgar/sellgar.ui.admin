import type { CreateCarrierPickupPointInput } from './create-carrier-pickup-point.input.ts';

export interface UpdateCarrierPickupPointInput extends CreateCarrierPickupPointInput {
  expectedVersion: string;
}
