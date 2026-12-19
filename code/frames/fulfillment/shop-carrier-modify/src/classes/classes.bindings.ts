import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopCarrierModifyControllerInterface } from './controller/shop-carrier-modify/shop-carrier-modify-controller.interface.ts';
import { ShopCarrierModifyController } from './controller/shop-carrier-modify/shop-carrier-modify.controller.ts';

export class ShopCarrierModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopCarrierModifyControllerInterface).to(ShopCarrierModifyController);
  }
}
