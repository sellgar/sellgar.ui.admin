import type { ShopEntity, ShopMethodSettingEntity, ShopPickupPointSettingEntity } from '@library/domain';

export interface ShopReceivingData {
  shop: ShopEntity;
  methods: ShopMethodSettingEntity[];
  pickupPoints: ShopPickupPointSettingEntity[];
}
