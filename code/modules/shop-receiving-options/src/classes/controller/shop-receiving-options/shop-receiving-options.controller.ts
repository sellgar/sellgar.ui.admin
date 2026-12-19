import { FulfillmentServiceInterface, ShopServiceInterface } from '@library/domain';
import { Controller, Inject } from '@sellgar/app';
import { ShopReceivingOptionsControllerInterface } from './shop-receiving-options-controller.interface.ts';

@Controller()
export class ShopReceivingOptionsController implements ShopReceivingOptionsControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(ShopServiceInterface) private readonly shops: ShopServiceInterface,
  ) {}

  async loader(args: Parameters<ShopReceivingOptionsControllerInterface['loader']>[0]) {
    const [shop, methods, options] = await Promise.all([
      this.shops.findByUuid(args.params.shopUuid),
      this.fulfillment.methods(),
      this.fulfillment.shopOptions(args.params.shopUuid),
    ]);
    return {
      shop,
      options: methods.map((method) => ({
        method,
        option: options.find((option) => option.methodCode === method.code),
      })),
    };
  }
}
