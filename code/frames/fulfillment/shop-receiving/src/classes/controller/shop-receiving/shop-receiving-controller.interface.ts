import type { ShopEntity } from '@library/domain';
import type { ShopReceivingRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams } from '@sellgar/app';

export abstract class ShopReceivingControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<RouteParams<typeof ShopReceivingRoute>>>): Promise<ShopEntity>;
}
