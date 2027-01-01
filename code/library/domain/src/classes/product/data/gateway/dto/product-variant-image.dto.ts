import { Expose } from 'class-transformer';
import { IsInstance, IsInt, IsOptional, IsUUID, Min, IsIn, IsString } from 'class-validator';

import type { ProductVariantImageInput } from '../input/product-variant-image.input.ts';

export class ProductVariantImageDto implements ProductVariantImageInput {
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
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
