import { Expose, Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, IsUUID, ValidateNested, IsIn } from 'class-validator';

import { ImageEntity } from '../../image';

export class VariantImageEntity {
  @Expose() @IsIn(['s3', 'external']) source: 's3' | 'external';
  @Expose() @IsString() path: string;

  @Expose()
  @IsUUID()
  uuid: string;

  @Expose()
  @IsUUID()
  imageUuid: string;

  @Expose()
  @ValidateNested()
  @Type(() => ImageEntity)
  image: ImageEntity;

  @Expose()
  @IsNumber()
  order: number;

  @Expose()
  @IsString()
  @IsOptional()
  alt?: string | null;
}
