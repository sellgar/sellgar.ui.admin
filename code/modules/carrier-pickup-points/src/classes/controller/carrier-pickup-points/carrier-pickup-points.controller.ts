import { FulfillmentServiceInterface, type CarrierPickupPointPageEntity } from '@library/domain';
import { Controller, Inject, InjectCollector, type CollectorInterface } from '@sellgar/app';

import { CarrierPickupPointsControllerInterface } from './carrier-pickup-points-controller.interface.ts';

const PAGE_LIMIT = 50;

@Controller()
export class CarrierPickupPointsController implements CarrierPickupPointsControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @InjectCollector('carrier-pickup-points')
    private readonly collector: CollectorInterface<CarrierPickupPointPageEntity, { nextToken: string | null }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  async loader(args: Parameters<CarrierPickupPointsControllerInterface['loader']>[0]) {
    const carrier = await this.fulfillment.carrier(args.params.carrierUuid);
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);

      const page = await this.fulfillment.carrierPickupPoints(carrier.uuid, { limit: PAGE_LIMIT, nextToken });
      state.set('nextToken', page.meta.nextToken);

      return collection.append([page]);
    });

    return {
      carrier,
      points: {
        items: [...new Map(pages.flatMap((page) => page.items).map((item) => [item.uuid, item])).values()],
        meta: pages.at(-1)?.meta ?? { limit: PAGE_LIMIT, nextToken: null },
      },
    };
  }
}
