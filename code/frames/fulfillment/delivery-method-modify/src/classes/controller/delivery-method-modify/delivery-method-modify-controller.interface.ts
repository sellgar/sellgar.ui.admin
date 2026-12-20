import type { DeliveryMethodEntity } from '@library/domain';
import type { DeliveryMethodModifyRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { DeliveryMethodModifyInput } from './input/delivery-method-modify.input.ts';

type Params = Partial<RouteParams<typeof DeliveryMethodModifyRoute>>;

export abstract class DeliveryMethodModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<DeliveryMethodEntity | undefined>;
  abstract action(args: ControllerArgs<WithPayload<DeliveryMethodModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
