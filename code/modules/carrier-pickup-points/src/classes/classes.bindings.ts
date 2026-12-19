import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { CarrierPickupPointsControllerInterface } from './controller/carrier-pickup-points/carrier-pickup-points-controller.interface.ts';
import { CarrierPickupPointsController } from './controller/carrier-pickup-points/carrier-pickup-points.controller.ts';

export class CarrierPickupPointsBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(CarrierPickupPointsControllerInterface).to(CarrierPickupPointsController);
  }
}
