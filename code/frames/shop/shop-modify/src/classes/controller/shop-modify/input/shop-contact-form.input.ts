import type { ShopContactPurpose, ShopContactType } from '@library/domain';

export interface ShopContactFormInput {
  type: ShopContactType;
  purpose: ShopContactPurpose;
  value: string;
  isPublic: boolean;
}
