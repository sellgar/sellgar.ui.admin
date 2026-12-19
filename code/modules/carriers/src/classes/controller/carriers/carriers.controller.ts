import { FulfillmentServiceInterface, type CarrierPageEntity } from '@library/domain';
import { Controller, Inject, InjectCollector, type CollectorInterface } from '@sellgar/app';

import { CarriersControllerInterface } from './carriers-controller.interface.ts';

const PAGE_LIMIT = 50;

@Controller()
export class CarriersController implements CarriersControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @InjectCollector('carriers')
    private readonly collector: CollectorInterface<CarrierPageEntity, { nextToken: string | null }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(): Promise<CarrierPageEntity> {
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);

      const page = await this.fulfillment.carriers({ limit: PAGE_LIMIT, nextToken });
      state.set('nextToken', page.meta.nextToken);

      return collection.append([page]);
    });

    return {
      items: [...new Map(pages.flatMap((page) => page.items).map((item) => [item.uuid, item])).values()],
      meta: pages.at(-1)?.meta ?? { limit: PAGE_LIMIT, nextToken: null },
    };
  }
}
