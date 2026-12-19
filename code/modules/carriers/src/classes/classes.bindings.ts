import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { CarriersControllerInterface } from './controller/carriers/carriers-controller.interface.ts';
import { CarriersController } from './controller/carriers/carriers.controller.ts';

export class CarriersBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(CarriersControllerInterface).to(CarriersController);
  }
}
