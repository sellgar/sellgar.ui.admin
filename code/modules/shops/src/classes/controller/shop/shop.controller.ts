import { FulfillmentServiceInterface, ShopServiceInterface } from '@library/domain';
import { Collector, Controller, Inject, RouteQueryServiceInterface } from '@sellgar/app';

import { FilterQuery } from './query/filter.query.ts';

import type { ShopListData } from './data/shop-list.data.ts';

import { ShopControllerInterface } from './shop-controller.interface.ts';

const PAGE_LIMIT = 50;

@Controller()
export class ShopController implements ShopControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(ShopServiceInterface)
    private readonly shopService: ShopServiceInterface,
    @Inject(RouteQueryServiceInterface)
    private readonly query: RouteQueryServiceInterface,
    @Inject(Collector)
    private readonly collector: Collector<ShopListData, { nextToken: string | null; queryKey: string }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(): Promise<ShopListData> {
    const filter = this.query.get(FilterQuery);
    const queryKey = JSON.stringify(filter);
    const previousQueryKey = this.collector.state.get('queryKey');

    if (previousQueryKey !== undefined && previousQueryKey !== queryKey) this.collector.reset();

    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');

      if (nextToken === null) return collection.append([]);

      const page = await this.shopService.findAll({ ...filter, limit: PAGE_LIMIT, nextToken });

      state.set('nextToken', page.meta.nextToken);
      state.set('queryKey', queryKey);

      const summaries = await this.fulfillment.shopSummaries(page.items.map((item) => item.uuid)).catch(() => []);
      const byShop = new Map(summaries.map((summary) => [summary.shopUuid, summary]));
      return collection.append([
        { ...page, items: page.items.map((shop) => ({ ...shop, receiving: byShop.get(shop.uuid) })) },
      ]);
    });
    const items = new Map(pages.flatMap((page) => page.items).map((item) => [item.uuid, item]));

    return {
      items: [...items.values()],
      meta: pages[pages.length - 1]?.meta ?? { limit: PAGE_LIMIT, nextToken: null },
    };
  }
}
