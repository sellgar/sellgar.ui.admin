import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

import { CommandDto } from './command.dto.ts';

export class CreatePickupPointDto extends CommandDto {
  @Expose()
  @IsUUID()
  addressUuid: string;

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
  @IsOptional()
  @IsString()
  @MaxLength(4096)
  instructions: string | null = null;
}
