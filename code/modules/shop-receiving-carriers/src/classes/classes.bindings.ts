import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopReceivingCarriersControllerInterface } from './controller/shop-receiving-carriers/shop-receiving-carriers-controller.interface.ts';
import { ShopReceivingCarriersController } from './controller/shop-receiving-carriers/shop-receiving-carriers.controller.ts';

export class ShopReceivingCarriersBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopReceivingCarriersControllerInterface).to(ShopReceivingCarriersController);
  }
}
