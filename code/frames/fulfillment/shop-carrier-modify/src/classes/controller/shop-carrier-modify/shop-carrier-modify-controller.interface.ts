import type { ShopCarrierSettingEntity } from '@library/domain';
import type { ShopCarrierModifyRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';
import type { ShopCarrierModifyInput } from './input/shop-carrier-modify.input.ts';
type Params = RouteParams<typeof ShopCarrierModifyRoute>;
export abstract class ShopCarrierModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<ShopCarrierSettingEntity>;
  abstract action(args: ControllerArgs<WithPayload<ShopCarrierModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
