import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopReceivingOptionsControllerInterface } from './controller/shop-receiving-options/shop-receiving-options-controller.interface.ts';
import { ShopReceivingOptionsController } from './controller/shop-receiving-options/shop-receiving-options.controller.ts';

export class ShopReceivingOptionsBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopReceivingOptionsControllerInterface).to(ShopReceivingOptionsController);
  }
}
