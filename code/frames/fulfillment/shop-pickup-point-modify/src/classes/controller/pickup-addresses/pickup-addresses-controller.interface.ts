import type { ShopPickupAddressPageEntity } from '@library/domain';
import type { ShopPickupPointCreateRoute } from '@library/route-tokens';
import type { ControllerArgs, WithParams, RouteParams } from '@sellgar/app';
export abstract class PickupAddressesControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof ShopPickupPointCreateRoute>>>,
  ): Promise<ShopPickupAddressPageEntity>;
}
