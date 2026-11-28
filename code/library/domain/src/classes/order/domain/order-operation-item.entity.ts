import { Expose } from 'class-transformer';
import { IsInt, IsUUID, Min, IsString } from 'class-validator';

export class OrderOperationItemEntity {
  @Expose() @IsString() @IsUUID() recordUuid: string;
  @Expose() @IsInt() @Min(0) quantity: number;
}
