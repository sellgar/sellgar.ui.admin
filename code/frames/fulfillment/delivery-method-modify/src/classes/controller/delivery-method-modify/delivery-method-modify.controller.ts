import { FulfillmentServiceInterface, type DeliveryMethodEntity } from '@library/domain';
import { DeliveryMethodsRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';

import { DeliveryMethodModifyControllerInterface } from './delivery-method-modify-controller.interface.ts';

@Controller()
export class DeliveryMethodModifyController implements DeliveryMethodModifyControllerInterface {
  private data: DeliveryMethodEntity | undefined;
  private pending: { intent: string; commandId: string } | undefined;

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  async loader(args: Parameters<DeliveryMethodModifyControllerInterface['loader']>[0]) {
    this.data = args.params.code ? await this.fulfillment.method(args.params.code) : undefined;
    return this.data;
  }

  async action(args: Parameters<DeliveryMethodModifyControllerInterface['action']>[0]): Promise<void> {
    if (this.data?.code !== args.params.code) throw new Error('Откройте способ получения заново');
    const input = { name: args.payload.name.trim(), enabled: args.payload.enabled };
    const intent = JSON.stringify({ code: this.data?.code, version: this.data?.version, input });

    if (this.pending && this.pending.intent !== intent) {
      throw new Error(
        'Результат предыдущей отправки неизвестен. Повторите сохранение с прежними значениями или проверьте список перед новым действием.',
      );
    }

    const commandId = this.pending?.commandId ?? uuid();
    this.pending = { intent, commandId };

    try {
      if (this.data) {
        await this.fulfillment.updateMethod(this.data.code, {
          ...input,
          commandId,
          expectedVersion: this.data.version,
        });
      } else {
        await this.fulfillment.createMethod({ ...input, commandId });
      }
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }

    await this.blocker.allow(() => this.navigate.to(DeliveryMethodsRoute, { replace: true, revalidate: true }));
  }

  close(): Promise<void> {
    return this.navigate.to(DeliveryMethodsRoute, { replace: true, revalidate: true });
  }
}
