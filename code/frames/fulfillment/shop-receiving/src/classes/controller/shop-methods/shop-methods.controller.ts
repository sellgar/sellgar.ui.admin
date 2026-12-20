import {
  FulfillmentServiceInterface,
  type ShopMethodSettingEntity,
  type ShopMethodSettingPageEntity,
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

import type { ShopMethodsInput } from './input/shop-methods.input.ts';
import type { ShopMethodsPendingData } from './data/shop-methods-pending.data.ts';
import { ShopMethodsControllerInterface } from './shop-methods-controller.interface.ts';

@Controller()
export class ShopMethodsController implements ShopMethodsControllerInterface {
  private shopUuid: string | undefined;
  private items = new Map<string, ShopMethodSettingEntity>();
  private pending: ShopMethodsPendingData | undefined;

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @InjectCollector('shop-methods')
    private readonly collector: CollectorInterface<ShopMethodSettingPageEntity, { nextToken: string | null }>,
  ) {}

  get hasMore(): boolean {
    return this.collector.state.get('nextToken') !== null;
  }

  get retryPayload(): ShopMethodsInput | undefined {
    return this.pending?.payload;
  }

  async loader(args: Parameters<ShopMethodsControllerInterface['loader']>[0]): Promise<ShopMethodSettingPageEntity> {
    if (this.shopUuid && this.shopUuid !== args.params.shopUuid) this.collector.reset();
    const shopUuid = args.params.shopUuid;
    const pages = await this.collector.execute(async (collection, state) => {
      const nextToken = state.get('nextToken');
      if (nextToken === null) return collection.append([]);
      const page = await this.fulfillment.shopMethodSettings(shopUuid, { limit: 50, nextToken });
      state.set('nextToken', page.meta.nextToken);
      return collection.append([page]);
    });
    const items = [...new Map(pages.flatMap((page) => page.items).map((item) => [item.method.code, item])).values()];
    this.shopUuid = shopUuid;
    this.items = new Map(items.map((item) => [item.method.code, item]));
    return { items, meta: pages.at(-1)?.meta ?? { limit: 50, nextToken: null } };
  }

  async action(args: Parameters<ShopMethodsControllerInterface['action']>[0]): Promise<void> {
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
      await this.fulfillment.setShopOption(this.pending.shopUuid, this.pending.payload.identity, this.pending.input);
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
