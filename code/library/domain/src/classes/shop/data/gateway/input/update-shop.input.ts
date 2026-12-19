import type { ShopAddressInput } from './shop-address.input.ts';
import type { ShopContactInput } from './shop-contact.input.ts';
import type { ShopLegalDetailsInput } from './shop-legal-details.input.ts';

export interface UpdateShopInput {
  version: number;
  name?: string;
  legalDetails?: ShopLegalDetailsInput | null;
  contacts?: ShopContactInput[];
  addresses?: ShopAddressInput[];
}
