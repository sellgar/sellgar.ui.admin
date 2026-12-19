import { FulfillmentServiceInterface, ShopServiceInterface, type PickupPointPageEntity } from '@library/domain';
import { Controller, Inject, InjectCollector, type CollectorInterface } from '@sellgar/app';
import { ShopPickupPointsControllerInterface } from './shop-pickup-points-controller.interface.ts';

@Controller()
export class ShopPickupPointsController implements ShopPickupPointsControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(ShopServiceInterface) private readonly shops: ShopServiceInterface,
    @InjectCollector('shop-pickup-points')
    private readonly collector: CollectorInterface<PickupPointPageEntity, { nextToken: string | null }>,
  ) {}
  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(args: Parameters<ShopPickupPointsControllerInterface['loader']>[0]) {
    const shop = await this.shops.findByUuid(args.params.shopUuid);
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);
      const page = await this.fulfillment.pickupPoints(shop.uuid, { limit: 50, nextToken });
      state.set('nextToken', page.meta.nextToken);
      return collection.append([page]);
    });
    return {
      shop,
      page: {
        items: [...new Map(pages.flatMap((page) => page.items).map((item) => [item.uuid, item])).values()],
        meta: pages.at(-1)?.meta ?? { limit: 50, nextToken: null },
      },
    };
  }
}
