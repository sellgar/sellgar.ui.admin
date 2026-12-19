import type { ShopPickupPointsRoute } from '@library/route-tokens';
import type { ControllerArgs, WithParams, RouteParams } from '@sellgar/app';
import type { ShopPickupPointsData } from './domain/shop-pickup-points.data.ts';

export abstract class ShopPickupPointsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof ShopPickupPointsRoute>>>,
  ): Promise<ShopPickupPointsData>;
}
