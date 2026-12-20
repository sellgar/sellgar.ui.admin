import type { SetShopPickupPointInput } from '@library/domain';

import type { ShopPointsInput } from '../input/shop-points.input.ts';

export interface ShopPointsPendingData {
  shopUuid: string;
  payload: ShopPointsInput;
  input: SetShopPickupPointInput;
}
