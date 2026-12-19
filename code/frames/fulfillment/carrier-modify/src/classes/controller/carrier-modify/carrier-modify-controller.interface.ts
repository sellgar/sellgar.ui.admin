import type { CarrierEntity } from '@library/domain';
import type { CarrierModifyRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { CarrierModifyInput } from './input/carrier-modify.input.ts';

type Params = Partial<RouteParams<typeof CarrierModifyRoute>>;

export abstract class CarrierModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<CarrierEntity | undefined>;
  abstract action(args: ControllerArgs<WithPayload<CarrierModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
