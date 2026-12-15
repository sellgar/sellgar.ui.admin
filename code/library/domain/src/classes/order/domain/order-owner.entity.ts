import { Expose, Type } from 'class-transformer';
import { IsDefined, IsIn, ValidateIf, ValidateNested } from 'class-validator';

import { OrderCustomerEntity } from './order-customer.entity.ts';

export class OrderOwnerEntity {
  @Expose()
  @IsIn(['user', 'unknown'])
  kind: 'user' | 'unknown';

  @Expose()
  @ValidateIf((object, value) => object.kind === 'user' || value !== null)
  @IsDefined()
  @ValidateNested()
  @Type(() => OrderCustomerEntity)
  user: OrderCustomerEntity | null;
}
