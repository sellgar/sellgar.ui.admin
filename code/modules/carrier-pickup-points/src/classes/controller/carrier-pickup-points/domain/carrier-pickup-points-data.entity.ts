import type { CarrierEntity, CarrierPickupPointPageEntity } from '@library/domain';

export interface CarrierPickupPointsDataEntity {
  carrier: CarrierEntity;
  points: CarrierPickupPointPageEntity;
}
