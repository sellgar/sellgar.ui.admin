import { Expose, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

import { CommandDto } from './command.dto.ts';

export class ShopMethodChangeDto {
  @Expose()
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  methodCode: string;

  @Expose()
  @IsString()
  @Matches(/^(0|[1-9]\d*)$/)
  expectedVersion: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;
}

export class ShopPointChangeDto {
  @Expose()
  @IsUUID()
  pickupPointUuid: string;

  @Expose()
  @IsString()
  @Matches(/^(0|[1-9]\d*)$/)
  expectedVersion: string;

  @Expose()
  @IsBoolean()
  enabled: boolean;
}

export class SaveShopSettingsDto extends CommandDto {
  @Expose()
  @IsArray()
  @ArrayMaxSize(1000)
  @ArrayUnique((item: ShopMethodChangeDto | null) => item?.methodCode)
  @ValidateNested({ each: true })
  @Type(() => ShopMethodChangeDto)
  methods: ShopMethodChangeDto[];

  @Expose()
  @IsArray()
  @ArrayMaxSize(1000)
  @ArrayUnique((item: ShopPointChangeDto | null) => item?.pickupPointUuid)
  @ValidateNested({ each: true })
  @Type(() => ShopPointChangeDto)
  pickupPoints: ShopPointChangeDto[];
}
