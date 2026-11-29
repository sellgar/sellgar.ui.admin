import { Expose, Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsIn,
  IsString,
  IsUUID,
  Length,
  Matches,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

import type { ManageOrderInput } from '../input/manage-order.input.ts';
import { OrderCommandItemDto } from './order-command-item.dto.ts';

export class ManageOrderDto implements ManageOrderInput {
  @Expose()
  @IsString()
  @IsIn(['adjust', 'reduce', 'cancel', 'fulfill', 'return', 'restock', 'refund'])
  kind: ManageOrderInput['kind'];
  @Expose() @IsString() @IsUUID() commandId: string;
  @Expose() @IsString() @Matches(/^[1-9]\d*$/) expectedVersion: string;
  @Expose()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(1, 512)
  reason: string;
  @Expose()
  @ValidateIf((input) => ['adjust', 'reduce', 'fulfill', 'return', 'restock'].includes(input.kind))
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(1000)
  @ValidateNested({ each: true })
  @Type(() => OrderCommandItemDto)
  items?: OrderCommandItemDto[];
}
