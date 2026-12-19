import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { DeliveryMethodsControllerInterface } from './controller/delivery-methods/delivery-methods-controller.interface.ts';
import { DeliveryMethodsController } from './controller/delivery-methods/delivery-methods.controller.ts';

export class DeliveryMethodsBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(DeliveryMethodsControllerInterface).to(DeliveryMethodsController);
  }
}
