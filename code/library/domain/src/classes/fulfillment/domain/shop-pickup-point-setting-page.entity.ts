import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';

import { MetaEntity } from '../../meta';
import { ShopPickupPointSettingEntity } from './shop-pickup-point-setting.entity.ts';

export class ShopPickupPointSettingPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ShopPickupPointSettingEntity)
  items: ShopPickupPointSettingEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
