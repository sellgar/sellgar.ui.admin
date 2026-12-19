import { FulfillmentServiceInterface, type CarrierPickupPointEntity } from '@library/domain';
import { CarrierPickupPointsRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';

import { CarrierPickupPointModifyControllerInterface } from './carrier-pickup-point-modify-controller.interface.ts';

@Controller()
export class CarrierPickupPointModifyController implements CarrierPickupPointModifyControllerInterface {
  private data: CarrierPickupPointEntity | undefined;
  private pending: { intent: string; commandId: string } | undefined;
  private carrierUuid = '';

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  async loader(args: Parameters<CarrierPickupPointModifyControllerInterface['loader']>[0]) {
    this.carrierUuid = args.params.carrierUuid;
    this.data = args.params.uuid
      ? await this.fulfillment.carrierPickupPoint(args.params.carrierUuid, args.params.uuid)
      : undefined;
    return this.data;
  }

  async action(args: Parameters<CarrierPickupPointModifyControllerInterface['action']>[0]): Promise<void> {
    if (this.carrierUuid !== args.params.carrierUuid || this.data?.uuid !== args.params.uuid)
      throw new Error('Откройте пункт выдачи заново');
    const input = {
      code: args.payload.code.trim(),
      name: args.payload.name.trim(),
      address: args.payload.address.trim(),
      instructions: args.payload.instructions.trim() || null,
      enabled: args.payload.enabled,
    };
    const intent = JSON.stringify({
      carrierUuid: args.params.carrierUuid,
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
        await this.fulfillment.updateCarrierPickupPoint(args.params.carrierUuid, this.data.uuid, {
          ...input,
          commandId,
          expectedVersion: this.data.version,
        });
      } else {
        await this.fulfillment.createCarrierPickupPoint(args.params.carrierUuid, { ...input, commandId });
      }
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }

    await this.blocker.allow(() =>
      this.navigate.to(CarrierPickupPointsRoute, {
        params: { carrierUuid: this.carrierUuid },
        replace: true,
        revalidate: true,
      }),
    );
  }

  close(): Promise<void> {
    return this.navigate.to(CarrierPickupPointsRoute, {
      params: { carrierUuid: this.carrierUuid },
      replace: true,
      revalidate: true,
    });
  }
}
