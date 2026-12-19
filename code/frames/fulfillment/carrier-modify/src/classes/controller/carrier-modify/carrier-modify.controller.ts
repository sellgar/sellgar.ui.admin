import { FulfillmentServiceInterface, type CarrierEntity } from '@library/domain';
import { CarriersRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';

import { CarrierModifyControllerInterface } from './carrier-modify-controller.interface.ts';

@Controller()
export class CarrierModifyController implements CarrierModifyControllerInterface {
  private data: CarrierEntity | undefined;
  private pending: { intent: string; commandId: string } | undefined;

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  async loader(args: Parameters<CarrierModifyControllerInterface['loader']>[0]) {
    this.data = args.params.uuid ? await this.fulfillment.carrier(args.params.uuid) : undefined;
    return this.data;
  }

  async action(args: Parameters<CarrierModifyControllerInterface['action']>[0]): Promise<void> {
    if (this.data?.uuid !== args.params.uuid) throw new Error('Откройте перевозчика заново');
    const input = { code: args.payload.code.trim(), name: args.payload.name.trim(), enabled: args.payload.enabled };
    const intent = JSON.stringify({ uuid: args.params.uuid, version: this.data?.version, input });

    if (this.pending && this.pending.intent !== intent) {
      throw new Error(
        'Результат предыдущей отправки неизвестен. Повторите сохранение с прежними значениями или проверьте список перед новым действием.',
      );
    }

    const commandId = this.pending?.commandId ?? uuid();
    this.pending = { intent, commandId };

    try {
      if (this.data) {
        await this.fulfillment.updateCarrier(this.data.uuid, {
          name: input.name,
          enabled: input.enabled,
          commandId,
          expectedVersion: this.data.version,
        });
      } else {
        await this.fulfillment.createCarrier({ ...input, commandId });
      }
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }

    await this.blocker.allow(() => this.navigate.to(CarriersRoute, { replace: true, revalidate: true }));
  }

  close(): Promise<void> {
    return this.navigate.to(CarriersRoute, { replace: true, revalidate: true });
  }
}
