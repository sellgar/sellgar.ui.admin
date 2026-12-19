import type { ShopAddressType } from '../../../domain/shop-address-type.enum.ts';

export interface ShopAddressInput {
  uuid?: string;
  type: ShopAddressType;
  address: string;
  comment?: string | null;
}
