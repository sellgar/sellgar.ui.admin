import { FulfillmentServiceInterface, type PickupPointDetailsEntity } from '@library/domain';
import { ShopPickupPointsRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';

import { ShopPickupPointModifyControllerInterface } from './shop-pickup-point-modify-controller.interface.ts';

@Controller()
export class ShopPickupPointModifyController implements ShopPickupPointModifyControllerInterface {
  private data: PickupPointDetailsEntity | undefined;
  private pending: { intent: string; commandId: string } | undefined;
  private shopUuid = '';

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  async loader(args: Parameters<ShopPickupPointModifyControllerInterface['loader']>[0]) {
    this.shopUuid = args.params.shopUuid;
    this.data = args.params.uuid
      ? await this.fulfillment.pickupPoint(args.params.shopUuid, args.params.uuid)
      : undefined;
    return this.data;
  }

  async action(args: Parameters<ShopPickupPointModifyControllerInterface['action']>[0]): Promise<void> {
    if (this.shopUuid !== args.params.shopUuid || this.data?.uuid !== args.params.uuid)
      throw new Error('Откройте пункт выдачи заново');
    const input = {
      addressUuid: args.payload.addressUuid,
      name: args.payload.name.trim(),
      instructions: args.payload.instructions.trim() || null,
      enabled: args.payload.enabled,
    };
    const intent = JSON.stringify({
      shopUuid: args.params.shopUuid,
      uuid: args.params.uuid,
      version: this.data?.version,
      input,
    });

    if (this.pending && this.pending.intent !== intent) {
      throw new Error(
        'Результат предыдущей отправки неизвестен. Повторите сохранение с прежними значениями или проверьте список перед новым действием.',
      );
    }

    const commandId = this.pending?.commandId ?? uuid();
    this.pending = { intent, commandId };

    try {
      if (this.data) {
        await this.fulfillment.updatePickupPoint(args.params.shopUuid, this.data.uuid, {
          ...input,
          commandId,
          expectedVersion: this.data.version,
        });
      } else {
        await this.fulfillment.createPickupPoint(args.params.shopUuid, { ...input, commandId });
      }
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }

    await this.blocker.allow(() =>
      this.navigate.to(ShopPickupPointsRoute, {
        params: { shopUuid: this.shopUuid },
        replace: true,
        revalidate: true,
      }),
    );
  }

  close(): Promise<void> {
    return this.navigate.to(ShopPickupPointsRoute, {
      params: { shopUuid: this.shopUuid },
      replace: true,
      revalidate: true,
    });
  }
}
