import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { PickupPointDetailsEntity } from './pickup-point-details.entity.ts';

export class PickupPointPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PickupPointDetailsEntity)
  items: PickupPointDetailsEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
