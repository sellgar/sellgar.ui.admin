import { Expose } from 'class-transformer';
import { IsBoolean, IsString, Matches } from 'class-validator';

import { CommandDto } from './command.dto.ts';

export class SetShopDeliveryOptionDto extends CommandDto {
  @Expose()
  @IsString()
  @Matches(/^(0|[1-9]\d*)$/)
  expectedVersion: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;
}
