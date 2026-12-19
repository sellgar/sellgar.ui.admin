import type { ShopEntity, PickupPointPageEntity } from '@library/domain';

export interface ShopPickupPointsData {
  shop: ShopEntity;
  page: PickupPointPageEntity;
}
