import type { ShopOptionModifyRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';
import type { ShopOptionForm } from './domain/shop-option-form.data.ts';
import type { ShopOptionModifyInput } from './input/shop-option-modify.input.ts';

type Params = RouteParams<typeof ShopOptionModifyRoute>;

export abstract class ShopOptionModifyControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<Params>>): Promise<ShopOptionForm>;
  abstract action(args: ControllerArgs<WithPayload<ShopOptionModifyInput, WithParams<Params>>>): Promise<void>;
  abstract close(): Promise<void>;
}
