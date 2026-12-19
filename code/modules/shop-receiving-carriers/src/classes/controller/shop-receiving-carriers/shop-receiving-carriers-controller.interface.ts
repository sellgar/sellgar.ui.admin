import type { ShopReceivingCarriersRoute } from '@library/route-tokens';
import type { ControllerArgs, WithParams, RouteParams } from '@sellgar/app';
import type { ShopReceivingCarriersDataEntity } from './domain/shop-receiving-carriers-data.entity.ts';

export abstract class ShopReceivingCarriersControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof ShopReceivingCarriersRoute>>>,
  ): Promise<ShopReceivingCarriersDataEntity>;
}
