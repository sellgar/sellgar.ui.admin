import type { DeliveryMethodEntity, ShopDeliveryOptionEntity } from '@library/domain';

export interface ShopOptionForm {
  method: DeliveryMethodEntity;
  option: ShopDeliveryOptionEntity | undefined;
}
