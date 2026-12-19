import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ShopPickupPointsControllerInterface } from './controller/shop-pickup-points/shop-pickup-points-controller.interface.ts';
import { ShopPickupPointsController } from './controller/shop-pickup-points/shop-pickup-points.controller.ts';

export class ShopPickupPointsBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ShopPickupPointsControllerInterface).to(ShopPickupPointsController);
  }
}
