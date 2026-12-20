import { Expose, Type } from 'class-transformer';
import { IsDefined, ValidateIf, ValidateNested } from 'class-validator';

import { DeliveryMethodEntity } from './delivery-method.entity.ts';
import { ShopDeliveryOptionEntity } from './shop-delivery-option.entity.ts';

export class ShopMethodSettingEntity {
  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => DeliveryMethodEntity)
  method: DeliveryMethodEntity;

  @Expose()
  @ValidateIf((_, value) => value !== null)
  @IsDefined()
  @ValidateNested()
  @Type(() => ShopDeliveryOptionEntity)
  setting: ShopDeliveryOptionEntity | null;
}
