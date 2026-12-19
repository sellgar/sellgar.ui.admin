import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { CarrierModifyControllerInterface } from './controller/carrier-modify/carrier-modify-controller.interface.ts';
import { CarrierModifyController } from './controller/carrier-modify/carrier-modify.controller.ts';

export class CarrierModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(CarrierModifyControllerInterface).to(CarrierModifyController);
  }
}
