import type { ShopReceivingOptionsRoute } from '@library/route-tokens';
import type { ControllerArgs, WithParams, RouteParams } from '@sellgar/app';
import type { ShopReceivingOptionsDataEntity } from './domain/shop-receiving-options-data.entity.ts';

export abstract class ShopReceivingOptionsControllerInterface {
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof ShopReceivingOptionsRoute>>>,
  ): Promise<ShopReceivingOptionsDataEntity>;
}
