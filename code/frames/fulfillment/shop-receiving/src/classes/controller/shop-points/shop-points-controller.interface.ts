import type { ShopPickupPointSettingPageEntity } from '@library/domain';
import type { ShopReceivingRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { ShopPointsInput } from './input/shop-points.input.ts';

type Params = RouteParams<typeof ShopReceivingRoute>;

export abstract class ShopPointsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract readonly retryPayload: ShopPointsInput | undefined;
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<ShopPickupPointSettingPageEntity>;
  abstract action(args: ControllerArgs<WithPayload<ShopPointsInput, WithParams<Params>>>): Promise<void>;
  abstract refresh(): Promise<void>;
}
