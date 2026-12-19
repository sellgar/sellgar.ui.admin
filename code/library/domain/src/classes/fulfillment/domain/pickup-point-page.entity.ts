import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { PickupPointEntity } from './pickup-point.entity.ts';

export class PickupPointPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PickupPointEntity)
  items: PickupPointEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
