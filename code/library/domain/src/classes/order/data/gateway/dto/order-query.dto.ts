import { Expose } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';

import type { OrderQueryInput } from '../input/order-query.input.ts';

export class OrderQueryDto implements OrderQueryInput {
  @Expose() @IsOptional() @IsString() @MaxLength(256) search?: string;
  @Expose()
  @IsOptional()
  @IsString()
  @IsIn([
    'draft',
    'confirming',
    'rejecting',
    'rejected',
    'ready',
    'processing',
    'paid',
    'expiring',
    'expired',
    'cancelled',
    'completed',
    'partially_returned',
    'returned',
  ])
  status?: string;
  @Expose() @IsOptional() @IsString() @IsUUID() shopUuid?: string;
  @Expose() @IsOptional() @IsInt() @Min(1) @Max(100) limit?: number;
  @Expose() @IsOptional() @IsString() nextToken?: string;
}
