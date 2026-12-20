import {
  FulfillmentServiceInterface,
  type ShopPickupPointSettingEntity,
  type ShopPickupPointSettingPageEntity,
} from '@library/domain';
import {
  Controller,
  Inject,
  InjectCollector,
  isHttpException,
  NavigateServiceInterface,
  type CollectorInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';
import { ShopReceivingRoute } from '@library/route-tokens';

import type { ShopPointsInput } from './input/shop-points.input.ts';
import type { ShopPointsPendingData } from './data/shop-points-pending.data.ts';
import { ShopPointsControllerInterface } from './shop-points-controller.interface.ts';

@Controller()
export class ShopPointsController implements ShopPointsControllerInterface {
  private shopUuid: string | undefined;
  private items = new Map<string, ShopPickupPointSettingEntity>();
  private pending: ShopPointsPendingData | undefined;

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @InjectCollector('shop-points')
    private readonly collector: CollectorInterface<ShopPickupPointSettingPageEntity, { nextToken: string | null }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  get retryPayload(): ShopPointsInput | undefined {
    return this.pending?.payload;
  }

  async loader(
    args: Parameters<ShopPointsControllerInterface['loader']>[0],
  ): Promise<ShopPickupPointSettingPageEntity> {
    if (this.shopUuid && this.shopUuid !== args.params.shopUuid) this.collector.reset();
    const shopUuid = args.params.shopUuid;
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);
      const page = await this.fulfillment.shopPickupPointSettings(shopUuid, { limit: 50, nextToken });
      state.set('nextToken', page.meta.nextToken);
      return collection.append([page]);
    });
    const items = [...new Map(pages.flatMap((page) => page.items).map((item) => [item.point.uuid, item])).values()];
    this.shopUuid = shopUuid;
    this.items = new Map(items.map((item) => [item.point.uuid, item]));
    return { items, meta: pages.at(-1)?.meta ?? { limit: 50, nextToken: null } };
  }

  async action(args: Parameters<ShopPointsControllerInterface['action']>[0]): Promise<void> {
    if (this.shopUuid !== args.params.shopUuid) throw new Error('Откройте настройки магазина заново');
    const item = this.items.get(args.payload.identity);
    if (!item) throw new Error('Обновите список перед изменением');
    if (
      this.pending &&
      (this.pending.shopUuid !== this.shopUuid ||
        this.pending.payload.identity !== args.payload.identity ||
        this.pending.payload.enabled !== args.payload.enabled)
    ) {
      throw new Error('Сначала повторите предыдущее сохранение: его результат ещё неизвестен');
    }
    this.pending ??= {
      shopUuid: this.shopUuid,
      payload: { ...args.payload },
      input: {
        commandId: uuid(),
        expectedVersion: item.setting?.version ?? '0',
        enabled: args.payload.enabled,
      },
    };
    try {
      await this.fulfillment.setShopPickupPoint(
        this.pending.shopUuid,
        this.pending.payload.identity,
        this.pending.input,
      );
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }
    this.pending = undefined;
    await this.refresh();
  }

  async refresh(): Promise<void> {
    this.collector.reset();
    if (!this.shopUuid) throw new Error('Откройте настройки магазина заново');
    await this.navigate.to(ShopReceivingRoute, {
      params: { shopUuid: this.shopUuid },
      replace: true,
      revalidate: true,
    });
  }
}
