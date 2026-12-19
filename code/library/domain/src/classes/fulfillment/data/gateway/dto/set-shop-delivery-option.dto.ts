import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsInt, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';

import { CommandDto } from './command.dto.ts';

import type { SetShopDeliveryOptionInput } from '../input/set-shop-delivery-option.input.ts';

export class SetShopDeliveryOptionDto extends CommandDto implements SetShopDeliveryOptionInput {
  @Expose()
  @IsString()
  @Matches(/^(0|[1-9]\d*)$/)
  expectedVersion: string;

  @Expose()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(256)
  name: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;

  @Expose()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  sortOrder: number;
}
