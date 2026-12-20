import { Expose, Type } from 'class-transformer';
import { IsArray, IsDefined, ValidateNested } from 'class-validator';
import { MetaEntity } from '../../meta';

import { DeliveryMethodEntity } from './delivery-method.entity.ts';

export class DeliveryMethodPageEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DeliveryMethodEntity)
  items: DeliveryMethodEntity[];

  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => MetaEntity)
  meta: MetaEntity;
}
