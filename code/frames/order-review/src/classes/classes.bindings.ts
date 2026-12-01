import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { OrderReviewControllerInterface } from './controller/order-review/order-review-controller.interface.ts';
import { OrderReviewController } from './controller/order-review/order-review.controller.ts';

export class OrderReviewBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(OrderReviewControllerInterface).to(OrderReviewController);
  }
}
