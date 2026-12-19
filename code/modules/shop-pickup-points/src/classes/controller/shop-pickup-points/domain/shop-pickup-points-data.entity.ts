import type { ShopEntity, PickupPointPageEntity } from '@library/domain';

export interface ShopPickupPointsDataEntity {
  shop: ShopEntity;
  page: PickupPointPageEntity;
}
