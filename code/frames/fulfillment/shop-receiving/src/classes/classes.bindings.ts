import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopReceivingControllerInterface } from './controller/shop-receiving/shop-receiving-controller.interface.ts';
import { ShopReceivingController } from './controller/shop-receiving/shop-receiving.controller.ts';

export class ShopReceivingBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopReceivingControllerInterface).to(ShopReceivingController);
  }
}
