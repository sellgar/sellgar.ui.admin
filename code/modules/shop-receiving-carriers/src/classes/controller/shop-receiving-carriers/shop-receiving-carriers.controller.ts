import { FulfillmentServiceInterface, ShopServiceInterface, type ShopCarrierSettingPageEntity } from '@library/domain';
import { Controller, Inject, InjectCollector, type CollectorInterface } from '@sellgar/app';
import { ShopReceivingCarriersControllerInterface } from './shop-receiving-carriers-controller.interface.ts';

@Controller()
export class ShopReceivingCarriersController implements ShopReceivingCarriersControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(ShopServiceInterface) private readonly shops: ShopServiceInterface,
    @InjectCollector('shop-receiving-carriers')
    private readonly collector: CollectorInterface<ShopCarrierSettingPageEntity, { nextToken: string | null }>,
  ) {}
  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(args: Parameters<ShopReceivingCarriersControllerInterface['loader']>[0]) {
    const shop = await this.shops.findByUuid(args.params.shopUuid);
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);
      const page = await this.fulfillment.shopCarrierSettings(shop.uuid, { limit: 50, nextToken });
      state.set('nextToken', page.meta.nextToken);
      return collection.append([page]);
    });
    return {
      shop,
      page: {
        items: [...new Map(pages.flatMap((page) => page.items).map((item) => [item.carrier.uuid, item])).values()],
        meta: pages.at(-1)?.meta ?? { limit: 50, nextToken: null },
      },
    };
  }
}
