import { Expose } from 'class-transformer';
import { IsInt, IsString, IsUUID, IsIn } from 'class-validator';

export class ProductVariantImageEntity {
  @Expose() @IsIn(['s3', 'external']) source: 's3' | 'external';
  @Expose() @IsString() path: string;

  @Expose()
  @IsUUID()
  imageUuid: string;

  @Expose()
  @IsString()
  fileName: string;

  @Expose()
  @IsInt()
  sortOrder: number;
}
