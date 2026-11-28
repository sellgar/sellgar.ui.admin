import { OrderServiceInterface, OrderPageEntity } from '@library/domain';
import { OrderReviewRoute } from '@library/route-tokens';
import { Collector, Controller, Inject, NavigateServiceInterface, RouteQueryServiceInterface } from '@sellgar/app';

import { OrderControllerInterface } from './order-controller.interface.ts';
import { OrderSearchQuery } from '../search/query/order-search.query.ts';

const PAGE_LIMIT = 50;

@Controller()
export class OrderController implements OrderControllerInterface {
  constructor(
    @Inject(OrderServiceInterface) private readonly orders: OrderServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigateService: NavigateServiceInterface,
    @Inject(RouteQueryServiceInterface) private readonly query: RouteQueryServiceInterface,
    @Inject(Collector)
    private readonly collector: Collector<OrderPageEntity, { nextToken: string | null; queryKey: string }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(): Promise<OrderPageEntity> {
    const filter = this.query.get(OrderSearchQuery);
    const queryKey = JSON.stringify(filter);
    const previousQueryKey = this.collector.state.get('queryKey');

    if (previousQueryKey !== undefined && previousQueryKey !== queryKey) this.collector.reset();

    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');

      if (nextToken === null) return collection.append([]);

      const page = await this.orders.getAll({ ...filter, limit: PAGE_LIMIT, nextToken });

      state.set('nextToken', page.meta.nextToken);
      state.set('queryKey', queryKey);

      return collection.append([page]);
    });
    const items = new Map(pages.flatMap((page) => page.items).map((item) => [item.uuid, item]));

    return Object.assign(new OrderPageEntity(), {
      items: [...items.values()],
      meta: pages[pages.length - 1].meta,
    });
  }

  open(uuid: string): Promise<void> {
    return this.navigateService.to(OrderReviewRoute, { params: { uuid } });
  }
}
