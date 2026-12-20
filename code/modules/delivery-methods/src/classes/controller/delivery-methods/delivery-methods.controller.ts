import { FulfillmentServiceInterface, type DeliveryMethodPageEntity } from '@library/domain';
import { Controller, Inject, InjectCollector, type CollectorInterface } from '@sellgar/app';

import { DeliveryMethodsControllerInterface } from './delivery-methods-controller.interface.ts';

const PAGE_LIMIT = 50;

@Controller()
export class DeliveryMethodsController implements DeliveryMethodsControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @InjectCollector('delivery-methods')
    private readonly collector: CollectorInterface<DeliveryMethodPageEntity, { nextToken: string | null }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(): Promise<DeliveryMethodPageEntity> {
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);

      const page = await this.fulfillment.methods({ limit: PAGE_LIMIT, nextToken });
      state.set('nextToken', page.meta.nextToken);

      return collection.append([page]);
    });

    return {
      items: [...new Map(pages.flatMap((page) => page.items).map((item) => [item.code, item])).values()],
      meta: pages.at(-1)?.meta ?? { limit: PAGE_LIMIT, nextToken: null },
    };
  }
}
