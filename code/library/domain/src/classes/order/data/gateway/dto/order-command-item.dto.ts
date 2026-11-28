import { Expose } from 'class-transformer';
import { IsInt, IsUUID, Max, Min, IsString } from 'class-validator';

import type { OrderCommandItemInput } from '../input/order-command-item.input.ts';

export class OrderCommandItemDto implements OrderCommandItemInput {
  @Expose() @IsString() @IsUUID() recordUuid: string;
  @Expose() @IsInt() @Min(0) @Max(2147483647) quantity: number;
}
