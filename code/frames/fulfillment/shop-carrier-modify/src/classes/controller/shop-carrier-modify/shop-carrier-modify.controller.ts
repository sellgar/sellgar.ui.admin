import { FulfillmentServiceInterface, type ShopCarrierSettingEntity } from '@library/domain';
import { ShopReceivingCarriersRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';
import { ShopCarrierModifyControllerInterface } from './shop-carrier-modify-controller.interface.ts';

@Controller()
export class ShopCarrierModifyController implements ShopCarrierModifyControllerInterface {
  private data: ShopCarrierSettingEntity | undefined;
  private shopUuid = '';
  private pending: { intent: string; commandId: string } | undefined;
  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}
  async loader(args: Parameters<ShopCarrierModifyControllerInterface['loader']>[0]) {
    this.shopUuid = args.params.shopUuid;
    this.data = await this.fulfillment.shopCarrierSetting(this.shopUuid, args.params.carrierUuid);
    return this.data;
  }
  async action(args: Parameters<ShopCarrierModifyControllerInterface['action']>[0]): Promise<void> {
    if (!this.data || this.shopUuid !== args.params.shopUuid || this.data.carrier.uuid !== args.params.carrierUuid)
      throw new Error('Откройте настройку перевозчика заново');
    const expectedVersion = this.data.setting?.version ?? '0';
    const enabled = args.payload.enabled;
    const intent = JSON.stringify({
      shopUuid: this.shopUuid,
      carrierUuid: this.data.carrier.uuid,
      expectedVersion,
      enabled,
    });
    if (this.pending && this.pending.intent !== intent)
      throw new Error(
        'Результат предыдущей отправки неизвестен. Повторите сохранение с прежними значениями или проверьте список перед новым действием.',
      );
    const commandId = this.pending?.commandId ?? uuid();
    this.pending = { intent, commandId };
    try {
      await this.fulfillment.setShopCarrier(this.shopUuid, this.data.carrier.uuid, {
        expectedVersion,
        enabled,
        commandId,
      });
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }
    await this.blocker.allow(() => this.close());
  }
  close(): Promise<void> {
    return this.navigate.to(ShopReceivingCarriersRoute, {
      params: { shopUuid: this.shopUuid },
      replace: true,
      revalidate: true,
    });
  }
}
