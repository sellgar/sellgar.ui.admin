import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { CarrierEntity } from './carrier.entity.ts';

export class CarrierPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CarrierEntity)
  items: CarrierEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
