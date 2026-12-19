import { FulfillmentServiceInterface, ShopServiceInterface } from '@library/domain';
import { ShopReceivingOptionsRoute } from '@library/route-tokens';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  NavigationBlockerServiceInterface,
} from '@sellgar/app';
import { uuid } from '@utils/generate';
import type { ShopOptionFormEntity } from './domain/shop-option-form.entity.ts';
import { ShopOptionModifyControllerInterface } from './shop-option-modify-controller.interface.ts';

@Controller()
export class ShopOptionModifyController implements ShopOptionModifyControllerInterface {
  private data: ShopOptionFormEntity | undefined;
  private shopUuid = '';
  private pending: { intent: string; commandId: string } | undefined;

  constructor(
    @Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface,
    @Inject(ShopServiceInterface) private readonly shops: ShopServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(NavigationBlockerServiceInterface) private readonly blocker: NavigationBlockerServiceInterface,
  ) {}

  async loader(args: Parameters<ShopOptionModifyControllerInterface['loader']>[0]): Promise<ShopOptionFormEntity> {
    const [, methods, options] = await Promise.all([
      this.shops.findByUuid(args.params.shopUuid),
      this.fulfillment.methods(),
      this.fulfillment.shopOptions(args.params.shopUuid),
    ]);
    const method = methods.find((item) => item.code === args.params.code);
    if (!method) throw new Error('Способ получения не найден');
    this.shopUuid = args.params.shopUuid;
    this.data = { method, option: options.find((item) => item.methodCode === method.code) };
    return this.data;
  }

  async action(args: Parameters<ShopOptionModifyControllerInterface['action']>[0]): Promise<void> {
    if (!this.data || this.shopUuid !== args.params.shopUuid || this.data.method.code !== args.params.code)
      throw new Error('Откройте настройку магазина заново');
    const input = { name: args.payload.name.trim(), enabled: args.payload.enabled, sortOrder: args.payload.sortOrder };
    const expectedVersion = this.data.option?.version ?? '0';
    const intent = JSON.stringify({ shopUuid: this.shopUuid, code: this.data.method.code, expectedVersion, input });
    if (this.pending && this.pending.intent !== intent)
      throw new Error(
        'Результат предыдущей отправки неизвестен. Повторите сохранение с прежними значениями или проверьте список перед новым действием.',
      );
    const commandId = this.pending?.commandId ?? uuid();
    this.pending = { intent, commandId };
    try {
      await this.fulfillment.setShopOption(this.shopUuid, this.data.method.code, {
        ...input,
        expectedVersion,
        commandId,
      });
    } catch (error) {
      if (isHttpException(error) && error.status >= 400 && error.status < 500) this.pending = undefined;
      throw error;
    }
    await this.blocker.allow(() => this.close());
  }

  close(): Promise<void> {
    return this.navigate.to(ShopReceivingOptionsRoute, {
      params: { shopUuid: this.shopUuid },
      replace: true,
      revalidate: true,
    });
  }
}
