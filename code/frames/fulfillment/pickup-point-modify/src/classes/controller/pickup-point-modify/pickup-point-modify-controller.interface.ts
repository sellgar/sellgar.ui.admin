import type { PickupPointEntity } from '@library/domain';
import type { PickupPointModifyRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { PickupPointModifyInput } from './input/pickup-point-modify.input.ts';

type Params = Partial<RouteParams<typeof PickupPointModifyRoute>>;

export abstract class PickupPointModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<PickupPointEntity | undefined>;
  abstract action(args: ControllerArgs<WithPayload<PickupPointModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
