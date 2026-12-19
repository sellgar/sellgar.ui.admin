import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { ShopCarrierEntity } from './shop-carrier.entity.ts';

export class ShopCarrierPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ShopCarrierEntity)
  items: ShopCarrierEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
