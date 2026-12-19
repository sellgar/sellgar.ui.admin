import type { ShopReceivingOptionsRoute } from '@library/route-tokens';
import type { ControllerArgs, WithParams, RouteParams } from '@sellgar/app';
import type { ShopReceivingOptionsData } from './domain/shop-receiving-options.data.ts';

export abstract class ShopReceivingOptionsControllerInterface {
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof ShopReceivingOptionsRoute>>>,
  ): Promise<ShopReceivingOptionsData>;
}
