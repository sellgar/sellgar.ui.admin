import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

import { CommandDto } from './command.dto.ts';

export class CreateCarrierPickupPointDto extends CommandDto {
  @Expose()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  code: string;

  @Expose()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(256)
  name: string;

  @Expose()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(4096)
  address: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;

  @Expose()
  @IsOptional()
  @IsString()
  @MaxLength(4096)
  instructions: string | null = null;
}
