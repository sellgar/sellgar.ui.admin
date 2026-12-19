import type { ShopEntity, ShopCarrierSettingPageEntity } from '@library/domain';

export interface ShopReceivingCarriersDataEntity {
  shop: ShopEntity;
  page: ShopCarrierSettingPageEntity;
}
