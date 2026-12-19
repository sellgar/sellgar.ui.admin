import type { CarrierPickupPointEntity } from '@library/domain';
import type { CarrierPickupPointModifyRoute, CarrierPickupPointsRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { CarrierPickupPointModifyInput } from './input/carrier-pickup-point-modify.input.ts';

type Params = RouteParams<typeof CarrierPickupPointsRoute> & Partial<RouteParams<typeof CarrierPickupPointModifyRoute>>;

export abstract class CarrierPickupPointModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<CarrierPickupPointEntity | undefined>;
  abstract action(args: ControllerArgs<WithPayload<CarrierPickupPointModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
