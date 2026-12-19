import type { ShopEntity, DeliveryMethodEntity, ShopDeliveryOptionEntity } from '@library/domain';

export interface ShopReceivingOptionsDataEntity {
  shop: ShopEntity;
  options: { method: DeliveryMethodEntity; option: ShopDeliveryOptionEntity | undefined }[];
}
