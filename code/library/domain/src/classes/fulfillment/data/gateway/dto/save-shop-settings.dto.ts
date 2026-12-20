import { Expose, Type } from 'class-transformer';
import { IsEnum } from 'class-validator';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsString,
  IsUUID,
  Matches,
  ValidateNested,
} from 'class-validator';

import { DeliveryMethodCode } from '../../../domain/delivery-method-code.enum';
import { CommandDto } from './command.dto.ts';

export class ShopMethodChangeDto {
  @Expose()
  @IsEnum(DeliveryMethodCode)
  methodCode: DeliveryMethodCode;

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
  @ArrayMaxSize(2)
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
