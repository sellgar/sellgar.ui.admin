import { ShopServiceInterface } from '@library/domain';
import { Controller, Inject } from '@sellgar/app';

import { ShopReceivingControllerInterface } from './shop-receiving-controller.interface.ts';

@Controller()
export class ShopReceivingController implements ShopReceivingControllerInterface {
  constructor(@Inject(ShopServiceInterface) private readonly shops: ShopServiceInterface) {}

  loader(args: Parameters<ShopReceivingControllerInterface['loader']>[0]) {
    return this.shops.findByUuid(args.params.shopUuid);
  }
}
