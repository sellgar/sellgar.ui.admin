import { Expose, Transform } from 'class-transformer';
import { IsBoolean, IsString, Matches, MaxLength, MinLength } from 'class-validator';

import { CommandDto } from './command.dto.ts';

import type { CreateCarrierInput } from '../input/create-carrier.input.ts';

export class CreateCarrierDto extends CommandDto implements CreateCarrierInput {
  @Expose()
  @IsString()
  @Matches(/^[a-z][a-z0-9_]{1,63}$/)
  code: string;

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
