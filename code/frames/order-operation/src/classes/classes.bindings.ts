import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { OrderOperationController } from './controller/order-operation/order-operation.controller.ts';
import { OrderOperationControllerInterface } from './controller/order-operation/order-operation-controller.interface.ts';

export class OrderOperationBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(OrderOperationControllerInterface).to(OrderOperationController);
  }
}
