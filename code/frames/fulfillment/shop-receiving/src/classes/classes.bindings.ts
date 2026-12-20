import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopReceivingControllerInterface } from './controller/shop-receiving/shop-receiving-controller.interface.ts';
import { ShopReceivingController } from './controller/shop-receiving/shop-receiving.controller.ts';
import { ShopMethodsControllerInterface } from './controller/shop-methods/shop-methods-controller.interface.ts';
import { ShopMethodsController } from './controller/shop-methods/shop-methods.controller.ts';
import { ShopPointsControllerInterface } from './controller/shop-points/shop-points-controller.interface.ts';
import { ShopPointsController } from './controller/shop-points/shop-points.controller.ts';

export class ShopReceivingBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopReceivingControllerInterface).to(ShopReceivingController);
    registry.bind(ShopMethodsControllerInterface).to(ShopMethodsController);
    registry.bind(ShopPointsControllerInterface).to(ShopPointsController);
  }
}
