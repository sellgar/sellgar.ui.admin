import type { DeliveryMethodCode } from '@library/domain';

export interface ShopReceivingInput {
  methodCodes: DeliveryMethodCode[];
  pickupPointUuids: string[];
}
