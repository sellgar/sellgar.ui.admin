import { FulfillmentServiceInterface, type PickupPointEntity } from '@library/domain';
import { PickupPointsRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';

import { PickupPointModifyControllerInterface } from './pickup-point-modify-controller.interface.ts';

@Controller()
export class PickupPointModifyController implements PickupPointModifyControllerInterface {
  private data: PickupPointEntity | undefined;
  private pending: { intent: string; commandId: string } | undefined;

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  async loader(args: Parameters<PickupPointModifyControllerInterface['loader']>[0]) {
    this.data = args.params.uuid ? await this.fulfillment.pickupPoint(args.params.uuid) : undefined;
    return this.data;
  }

  async action(args: Parameters<PickupPointModifyControllerInterface['action']>[0]): Promise<void> {
    if (this.data?.uuid !== args.params.uuid) throw new Error('Откройте пункт выдачи заново');
    const input = {
      name: args.payload.name.trim(),
      address: args.payload.address.trim(),
      instructions: args.payload.instructions.trim() || null,
      enabled: args.payload.enabled,
    };
    const intent = JSON.stringify({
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
        await this.fulfillment.updatePickupPoint(this.data.uuid, {
          ...input,
          commandId,
          expectedVersion: this.data.version,
        });
      } else {
        await this.fulfillment.createPickupPoint({ ...input, commandId });
      }
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }

    await this.blocker.allow(() =>
      this.navigate.to(PickupPointsRoute, {
        replace: true,
        revalidate: true,
      }),
    );
  }

  close(): Promise<void> {
    return this.navigate.to(PickupPointsRoute, {
      replace: true,
      revalidate: true,
    });
  }
}
