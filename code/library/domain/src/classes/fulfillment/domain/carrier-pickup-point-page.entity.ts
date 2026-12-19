import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { CarrierPickupPointEntity } from './carrier-pickup-point.entity.ts';

export class CarrierPickupPointPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CarrierPickupPointEntity)
  items: CarrierPickupPointEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
