import { Expose } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, IsUUID, IsIn } from 'class-validator';

import { PropertyOptionExtraKind } from './property-option-extra-kind.enum.ts';
import { PropertyOptionTextDisplay } from './property-option-text-display.enum.ts';

export class PropertyOptionExtraEntity {
  @Expose() @IsOptional() @IsIn(['s3', 'external']) imageSource: 's3' | 'external' | null;

  @Expose()
  @IsEnum(PropertyOptionExtraKind)
  type: PropertyOptionExtraKind;

  @Expose()
  @IsInt()
  sortOrder: number;

  @Expose()
  @IsOptional()
  @IsEnum(PropertyOptionTextDisplay)
  textDisplay: PropertyOptionTextDisplay | null;

  @Expose()
  @IsOptional()
  @IsString()
  valueText: string | null;

  @Expose()
  @IsOptional()
  @IsString()
  valueColor: string | null;

  @Expose()
  @IsOptional()
  @IsString()
  imagePath: string | null;
}
