import { Expose } from 'class-transformer';
import { IsBoolean, IsString, Matches } from 'class-validator';

import { CommandDto } from './command.dto.ts';

import type { SetShopCarrierInput } from '../input/set-shop-carrier.input.ts';

export class SetShopCarrierDto extends CommandDto implements SetShopCarrierInput {
  @Expose()
  @IsString()
  @Matches(/^(0|[1-9]\d*)$/)
  expectedVersion: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;
}
