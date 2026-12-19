import { PickupAddressesControllerInterface } from './controller/pickup-addresses/pickup-addresses-controller.interface.ts';
import { PickupAddressesController } from './controller/pickup-addresses/pickup-addresses.controller.ts';
import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopPickupPointModifyControllerInterface } from './controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';
import { ShopPickupPointModifyController } from './controller/shop-pickup-point-modify/shop-pickup-point-modify.controller.ts';

export class ShopPickupPointModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(PickupAddressesControllerInterface).to(PickupAddressesController);
    registry.bind(ShopPickupPointModifyControllerInterface).to(ShopPickupPointModifyController);
  }
}
