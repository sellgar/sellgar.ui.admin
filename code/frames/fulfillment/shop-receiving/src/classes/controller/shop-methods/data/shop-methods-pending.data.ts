import type { SetShopDeliveryOptionInput } from '@library/domain';

import type { ShopMethodsInput } from '../input/shop-methods.input.ts';

export interface ShopMethodsPendingData {
  shopUuid: string;
  payload: ShopMethodsInput;
  input: SetShopDeliveryOptionInput;
}
