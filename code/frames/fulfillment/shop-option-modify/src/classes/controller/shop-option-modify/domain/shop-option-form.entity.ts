import type { DeliveryMethodEntity, ShopDeliveryOptionEntity } from '@library/domain';

export interface ShopOptionFormEntity {
  method: DeliveryMethodEntity;
  option: ShopDeliveryOptionEntity | undefined;
}
