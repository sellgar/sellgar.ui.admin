import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsString, Matches, MaxLength, MinLength } from 'class-validator';

import { CommandDto } from './command.dto.ts';

import type { UpdateCarrierInput } from '../input/update-carrier.input.ts';

export class UpdateCarrierDto extends CommandDto implements UpdateCarrierInput {
  @Expose()
  @IsString()
  @Matches(/^[1-9]\d*$/)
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
}
