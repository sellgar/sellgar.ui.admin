import type { PickupPointDetailsEntity } from '@library/domain';
import type { ShopPickupPointModifyRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';
import type { ShopPickupPointModifyInput } from './input/shop-pickup-point-modify.input.ts';
type Params = Omit<RouteParams<typeof ShopPickupPointModifyRoute>, 'uuid'> &
  Partial<Pick<RouteParams<typeof ShopPickupPointModifyRoute>, 'uuid'>>;
export abstract class ShopPickupPointModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<PickupPointDetailsEntity | undefined>;
  abstract action(args: ControllerArgs<WithPayload<ShopPickupPointModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
