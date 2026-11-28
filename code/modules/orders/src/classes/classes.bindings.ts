import { BindingModuleInterface, Collector, type BindingRegistryInterface } from '@sellgar/app';

import { OrderController } from './controller/order/order.controller.ts';
import { OrderControllerInterface } from './controller/order/order-controller.interface.ts';
import { SearchController } from './controller/search/search.controller.ts';
import { SearchControllerInterface } from './controller/search/search-controller.interface.ts';

export class OrdersBindings extends BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(Collector).toSelf().inSingletonScope();
    registry.bind(OrderControllerInterface).to(OrderController);
    registry.bind(SearchControllerInterface).to(SearchController);
  }
}
