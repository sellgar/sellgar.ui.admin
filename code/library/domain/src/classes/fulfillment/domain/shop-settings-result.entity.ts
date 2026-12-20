import { Expose, Type } from 'class-transformer';
import { IsArray, IsUUID, ValidateNested } from 'class-validator';

import { ShopDeliveryOptionEntity } from './shop-delivery-option.entity.ts';
import { ShopPickupPointEntity } from './shop-pickup-point.entity.ts';

export class ShopSettingsResultEntity {
  @Expose()
  @IsUUID()
  shopUuid: string;

  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ShopDeliveryOptionEntity)
  methods: ShopDeliveryOptionEntity[];

  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ShopPickupPointEntity)
  pickupPoints: ShopPickupPointEntity[];
}
