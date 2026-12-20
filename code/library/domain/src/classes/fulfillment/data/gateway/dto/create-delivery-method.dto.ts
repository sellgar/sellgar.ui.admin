import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsString, MaxLength, MinLength } from 'class-validator';

import { CommandDto } from './command.dto.ts';

export class CreateDeliveryMethodDto extends CommandDto {
  @Expose()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(256)
  name: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;
}
