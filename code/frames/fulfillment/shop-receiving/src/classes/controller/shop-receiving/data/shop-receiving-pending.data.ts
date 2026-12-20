import type { SaveShopSettingsInput } from '@library/domain';

export interface ShopReceivingPendingData {
  shopUuid: string;
  intent: string;
  command: SaveShopSettingsInput;
}
