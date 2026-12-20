import type { CreateDeliveryMethodInput } from './create-delivery-method.input.ts';

export interface UpdateDeliveryMethodInput extends CreateDeliveryMethodInput {
  expectedVersion: string;
}
