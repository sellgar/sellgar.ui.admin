import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';

import { FulfillmentServiceInterface, ShopServiceInterface } from '@library/domain';
import { ShopsRoute } from '@library/route-tokens';
import { uuid } from '@utils/generate';

import type { ShopReceivingData } from './data/shop-receiving.data.ts';
import type { ShopReceivingPendingData } from './data/shop-receiving-pending.data.ts';
import { ShopReceivingControllerInterface } from './shop-receiving-controller.interface.ts';

@Controller()
export class ShopReceivingController implements ShopReceivingControllerInterface {
  private data: ShopReceivingData | undefined;

  private pending: ShopReceivingPendingData | undefined;

  private conflict = false;

  constructor(
    @Inject(ShopServiceInterface) private readonly shops: ShopServiceInterface,
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  get awaitingConfirmation(): boolean {
    return this.pending !== undefined;
  }

  get requiresReopen(): boolean {
    return this.conflict;
  }

  async loader(args: Parameters<ShopReceivingControllerInterface['loader']>[0]): Promise<ShopReceivingData> {
    const shopUuid = args.params.shopUuid;
    const [shop, methods, pickupPoints] = await Promise.all([
      this.shops.findByUuid(shopUuid),
      this.readAll((nextToken) => this.fulfillment.shopMethodSettings(shopUuid, { limit: 100, nextToken })),
      this.readAll((nextToken) => this.fulfillment.shopPickupPointSettings(shopUuid, { limit: 100, nextToken })),
    ]);

    this.data = { shop, methods, pickupPoints };

    return this.data;
  }

  async action(args: Parameters<ShopReceivingControllerInterface['action']>[0]): Promise<void> {
    const data = this.data;

    if (!data || data.shop.uuid !== args.params.shopUuid) throw new Error('Откройте настройки магазина заново');

    if (this.conflict) throw new Error('Настройки изменились. Закройте форму и откройте её снова.');

    const methodCodes = new Set(args.payload.methodCodes);
    const pointUuids = new Set(args.payload.pickupPointUuids);

    for (const item of data.methods) methodCodes.delete(item.method.code);
    for (const item of data.pickupPoints) pointUuids.delete(item.point.uuid);
    if (methodCodes.size || pointUuids.size) throw new Error('Выбор содержит неизвестные записи справочника');

    const intent = JSON.stringify({
      methodCodes: [...new Set(args.payload.methodCodes)].sort(),
      pickupPointUuids: [...new Set(args.payload.pickupPointUuids)].sort(),
    });

    if (this.pending && (this.pending.shopUuid !== data.shop.uuid || this.pending.intent !== intent)) {
      throw new Error('Сначала повторите сохранение прежнего выбора: его результат ещё неизвестен');
    }

    const selectedMethods = new Set(args.payload.methodCodes);
    const selectedPoints = new Set(args.payload.pickupPointUuids);

    this.pending ??= {
      shopUuid: data.shop.uuid,
      intent,
      command: {
        commandId: uuid(),
        methods: data.methods
          .filter((item) => selectedMethods.has(item.method.code) !== (item.setting?.enabled ?? false))
          .map((item) => ({
            methodCode: item.method.code,
            expectedVersion: item.setting?.version ?? '0',
            enabled: selectedMethods.has(item.method.code),
          })),
        pickupPoints: data.pickupPoints
          .filter((item) => selectedPoints.has(item.point.uuid) !== (item.setting?.enabled ?? false))
          .map((item) => ({
            pickupPointUuid: item.point.uuid,
            expectedVersion: item.setting?.version ?? '0',
            enabled: selectedPoints.has(item.point.uuid),
          })),
      },
    };
    const pending = this.pending;

    try {
      if (pending.command.methods.length || pending.command.pickupPoints.length) {
        await this.fulfillment.saveShopSettings(pending.shopUuid, pending.command);
      }
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) {
        this.pending = undefined;
        this.conflict = error.status === 409;
      }

      throw error;
    }
    await this.blocker.allow(() => this.close());
    this.pending = undefined;
  }

  close(): Promise<void> {
    return this.navigate.to(ShopsRoute, { replace: true, revalidate: true });
  }

  private async readAll<T>(
    read: (nextToken: string | undefined) => Promise<{ items: T[]; meta: { nextToken: string | null } }>,
  ): Promise<T[]> {
    const items: T[] = [];
    let nextToken: string | undefined;

    do {
      const page = await read(nextToken);

      items.push(...page.items);
      if (page.meta.nextToken === null) break;

      nextToken = page.meta.nextToken;
    } while (true);

    return items;
  }
}
