import type { ShopAddressType } from '@library/domain';

export interface ShopAddressFormInput {
  uuid?: string;
  type: ShopAddressType;
  address: string;
  comment: string;
}
