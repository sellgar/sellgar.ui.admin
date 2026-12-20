import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { PickupPointModifyControllerInterface } from './controller/pickup-point-modify/pickup-point-modify-controller.interface.ts';
import { PickupPointModifyController } from './controller/pickup-point-modify/pickup-point-modify.controller.ts';

export class PickupPointModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(PickupPointModifyControllerInterface).to(PickupPointModifyController);
  }
}
