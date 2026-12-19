import type { CarrierPickupPointsRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams } from '@sellgar/app';

import type { CarrierPickupPointsDataEntity } from './domain/carrier-pickup-points-data.entity.ts';

export abstract class CarrierPickupPointsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof CarrierPickupPointsRoute>>>,
  ): Promise<CarrierPickupPointsDataEntity>;
}
