import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { DeliveryMethodModifyControllerInterface } from './controller/delivery-method-modify/delivery-method-modify-controller.interface.ts';
import { DeliveryMethodModifyController } from './controller/delivery-method-modify/delivery-method-modify.controller.ts';

export class DeliveryMethodModifyBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(DeliveryMethodModifyControllerInterface).to(DeliveryMethodModifyController);
  }
}
