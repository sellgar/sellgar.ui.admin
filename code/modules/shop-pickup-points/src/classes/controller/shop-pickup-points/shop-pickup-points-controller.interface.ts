import type { ShopPickupPointsRoute } from '@library/route-tokens';
import type { ControllerArgs, WithParams, RouteParams } from '@sellgar/app';
import type { ShopPickupPointsDataEntity } from './domain/shop-pickup-points-data.entity.ts';

export abstract class ShopPickupPointsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof ShopPickupPointsRoute>>>,
  ): Promise<ShopPickupPointsDataEntity>;
}
