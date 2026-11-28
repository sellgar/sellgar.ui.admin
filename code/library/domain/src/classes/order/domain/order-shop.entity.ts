import { Expose } from 'class-transformer';
import { IsString, IsUUID } from 'class-validator';

export class OrderShopEntity {
  @Expose()
  @IsString()
  @IsUUID()
  uuid: string;
  @Expose()
  @IsString()
  name: string;
}
