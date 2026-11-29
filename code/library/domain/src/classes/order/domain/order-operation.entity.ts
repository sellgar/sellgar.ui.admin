import { Expose, Type } from 'class-transformer';
import { IsArray, IsDateString, IsIn, IsString, IsUUID, Matches, ValidateIf, ValidateNested } from 'class-validator';

import { OrderOperationItemEntity } from './order-operation-item.entity.ts';

export class OrderOperationEntity {
  @Expose() @IsString() @IsUUID() uuid: string;
  @Expose() @IsString() @IsIn(['adjust', 'reduce', 'cancel', 'fulfill', 'return', 'restock', 'refund']) kind:
    'adjust' | 'reduce' | 'cancel' | 'fulfill' | 'return' | 'restock' | 'refund';
  @Expose() @IsString() @IsIn(['processing', 'completed', 'failed']) status: 'processing' | 'completed' | 'failed';
  @Expose() @IsString() @IsUUID() actorUuid: string;
  @Expose() @IsIn(['staff', 'customer']) actorType: 'staff' | 'customer';
  @Expose() @IsString() reason: string;
  @Expose() @IsString() @Matches(/^\d+\.\d{2}$/) amount: string;
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderOperationItemEntity)
  items: OrderOperationItemEntity[];
  @Expose() @IsDateString() createdAt: string;
  @Expose() @IsDateString() updatedAt: string;
  @Expose() @ValidateIf((_object, value) => value !== null) @IsString() failureCode: string | null;
}
