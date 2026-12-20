import { Expose } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

import type { FulfillmentQueryInput } from '../input/fulfillment-query.input.ts';

export class FulfillmentQueryDto implements FulfillmentQueryInput {
  @Expose() @IsOptional() @IsInt() @Min(1) @Max(100) limit?: number;

  @Expose() @IsOptional() @IsString() @MinLength(1) nextToken?: string;
}
