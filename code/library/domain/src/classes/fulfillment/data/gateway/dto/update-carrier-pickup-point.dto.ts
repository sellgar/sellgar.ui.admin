import { Expose } from 'class-transformer';
import { IsString, Matches } from 'class-validator';

import { CreateCarrierPickupPointDto } from './create-carrier-pickup-point.dto.ts';

export class UpdateCarrierPickupPointDto extends CreateCarrierPickupPointDto {
  @Expose()
  @IsString()
  @Matches(/^[1-9]\d*$/)
  expectedVersion: string;
}
