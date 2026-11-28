import { Expose } from 'class-transformer';
import { IsInt, IsUUID, Matches, Min, IsString } from 'class-validator';

export class OrderManagedItemEntity {
  @Expose() @IsString() @IsUUID() recordUuid: string;
  @Expose() @IsString() @Matches(/^\d+\.\d{2}$/) subtotal: string;
  @Expose() @IsInt() @Min(0) quantity: number;
  @Expose() @IsInt() @Min(0) cancelledQuantity: number;
  @Expose() @IsInt() @Min(0) fulfilledQuantity: number;
  @Expose() @IsInt() @Min(0) returnedQuantity: number;
  @Expose() @IsInt() @Min(0) restockedQuantity: number;
}
