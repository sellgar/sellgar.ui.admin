import type { ShopMethodSettingPageEntity } from '@library/domain';
import type { ShopReceivingRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { ShopMethodsInput } from './input/shop-methods.input.ts';

type Params = RouteParams<typeof ShopReceivingRoute>;

export abstract class ShopMethodsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract readonly retryPayload: ShopMethodsInput | undefined;
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<ShopMethodSettingPageEntity>;
  abstract action(args: ControllerArgs<WithPayload<ShopMethodsInput, WithParams<Params>>>): Promise<void>;
  abstract refresh(): Promise<void>;
}
