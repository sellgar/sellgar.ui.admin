import { Expose, Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';

import { OrderEntity } from './order.entity.ts';
import { OrderOperationEntity } from './order-operation.entity.ts';

export class OrderDetailEntity extends OrderEntity {
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderOperationEntity)
  operations: OrderOperationEntity[];
}
