import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { PickupPointsControllerInterface } from './controller/pickup-points/pickup-points-controller.interface.ts';
import { PickupPointsController } from './controller/pickup-points/pickup-points.controller.ts';

export class PickupPointsBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(PickupPointsControllerInterface).to(PickupPointsController);
  }
}
