import type { ShopEntity, DeliveryMethodEntity, ShopDeliveryOptionEntity } from '@library/domain';

export interface ShopReceivingOptionsData {
  shop: ShopEntity;
  options: { method: DeliveryMethodEntity; option: ShopDeliveryOptionEntity | undefined }[];
}
