import { Expose } from 'class-transformer';
import { IsInstance, IsInt, IsOptional, IsUUID, Max, Min, IsIn, IsString } from 'class-validator';

import type { BrandImageInput } from '../input/brand-image.input.ts';

export class BrandImageDto implements BrandImageInput {
  @Expose() @IsOptional() @IsString() fileName?: string;

  @Expose() @IsOptional() @IsIn(['s3', 'external']) source?: 's3' | 'external';
  @Expose() @IsOptional() @IsString() path?: string;

  @Expose()
  @IsUUID()
  @IsOptional()
  imageUuid?: string;

  @Expose()
  @IsInstance(File)
  @IsOptional()
  file?: File;

  @Expose()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  @IsOptional()
  sortOrder?: number;
}
