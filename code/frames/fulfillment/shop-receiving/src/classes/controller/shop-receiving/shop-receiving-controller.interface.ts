import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { ShopReceivingRoute } from '@library/route-tokens';

import type { ShopReceivingData } from './data/shop-receiving.data.ts';
import type { ShopReceivingInput } from './input/shop-receiving.input.ts';

type Params = RouteParams<typeof ShopReceivingRoute>;

export abstract class ShopReceivingControllerInterface {
  abstract readonly awaitingConfirmation: boolean;

  abstract readonly requiresReopen: boolean;

  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<ShopReceivingData>;

  abstract action(args: ControllerArgs<WithPayload<ShopReceivingInput, WithParams<Params>>>): Promise<void>;

  abstract close(): Promise<void>;
}
