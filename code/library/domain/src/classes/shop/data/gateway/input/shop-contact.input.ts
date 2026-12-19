import type { ShopContactPurpose } from '../../../domain/shop-contact-purpose.enum.ts';
import type { ShopContactType } from '../../../domain/shop-contact-type.enum.ts';

export interface ShopContactInput {
  type: ShopContactType;
  purpose: ShopContactPurpose;
  value: string;
  isPublic: boolean;
  sortOrder: number;
}
