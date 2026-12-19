import { Expose, Type } from 'class-transformer';
import { IsDefined, ValidateNested } from 'class-validator';
import { PickupPointEntity } from './pickup-point.entity.ts';
import { ShopPickupAddressEntity } from './shop-pickup-address.entity.ts';

export class PickupPointDetailsEntity extends PickupPointEntity {
  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => ShopPickupAddressEntity)
  address: ShopPickupAddressEntity;
}
