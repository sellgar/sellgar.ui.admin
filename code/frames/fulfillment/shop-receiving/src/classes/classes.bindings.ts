import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopReceivingController } from './controller/shop-receiving/shop-receiving.controller.ts';
import { ShopReceivingControllerInterface } from './controller/shop-receiving/shop-receiving-controller.interface.ts';

export class ShopReceivingBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopReceivingControllerInterface).to(ShopReceivingController);
  }
}
