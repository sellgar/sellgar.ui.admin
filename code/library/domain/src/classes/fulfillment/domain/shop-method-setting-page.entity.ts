import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { ShopMethodSettingEntity } from './shop-method-setting.entity.ts';

export class ShopMethodSettingPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ShopMethodSettingEntity)
  items: ShopMethodSettingEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
