import type { ShopEntity, ShopReceivingSummaryEntity } from '@library/domain';

export interface ShopListItemData extends ShopEntity {
  receiving: ShopReceivingSummaryEntity | undefined;
}
