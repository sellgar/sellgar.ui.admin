import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopOptionModifyControllerInterface } from './controller/shop-option-modify/shop-option-modify-controller.interface.ts';
import { ShopOptionModifyController } from './controller/shop-option-modify/shop-option-modify.controller.ts';

export class ShopOptionModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopOptionModifyControllerInterface).to(ShopOptionModifyController);
  }
}
