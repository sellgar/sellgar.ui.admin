import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { CarrierPickupPointModifyControllerInterface } from './controller/carrier-pickup-point-modify/carrier-pickup-point-modify-controller.interface.ts';
import { CarrierPickupPointModifyController } from './controller/carrier-pickup-point-modify/carrier-pickup-point-modify.controller.ts';

export class CarrierPickupPointModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(CarrierPickupPointModifyControllerInterface).to(CarrierPickupPointModifyController);
  }
}
