import { Expose } from 'class-transformer';
import { IsString, Matches } from 'class-validator';

import { CreatePickupPointDto } from './create-pickup-point.dto.ts';

export class UpdatePickupPointDto extends CreatePickupPointDto {
  @Expose()
  @IsString()
  @Matches(/^[1-9]\d*$/)
  expectedVersion: string;
}
