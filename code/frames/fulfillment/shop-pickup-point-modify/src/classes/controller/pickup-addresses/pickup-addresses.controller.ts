import { FulfillmentServiceInterface, type ShopPickupAddressPageEntity } from '@library/domain';
import { Controller, Inject, InjectCollector, type CollectorInterface } from '@sellgar/app';
import { PickupAddressesControllerInterface } from './pickup-addresses-controller.interface.ts';
@Controller()
export class PickupAddressesController implements PickupAddressesControllerInterface {
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @InjectCollector('pickup-addresses')
    private readonly collector: CollectorInterface<ShopPickupAddressPageEntity, { nextToken: string | null }>,
  ) {}
  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }
  async loader(args: Parameters<PickupAddressesControllerInterface['loader']>[0]) {
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);
      const page = await this.fulfillment.shopAddresses(args.params.shopUuid, { limit: 50, nextToken });
      state.set('nextToken', page.meta.nextToken);
      return collection.append([page]);
    });
    return {
      items: [...new Map(pages.flatMap((page) => page.items).map((item) => [item.uuid, item])).values()],
      meta: pages.at(-1)?.meta ?? { limit: 50, nextToken: null },
    };
  }
}
