import type { ShopResultEntity } from '@library/domain';

import type { ShopListItemData } from './shop-list-item.data.ts';

export interface ShopListData {
  items: ShopListItemData[];
  meta: ShopResultEntity['meta'];
}
