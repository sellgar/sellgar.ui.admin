import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { OrderServiceInterface } from './application/order-service.interface.ts';
import { OrderService } from './application/order.service.ts';
import { OrderGatewayInterface } from './data/gateway/order-gateway.interface.ts';
import { OrderGateway } from './data/gateway/order.gateway.ts';

export class OrderBinding extends BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(OrderGatewayInterface).to(OrderGateway);
    registry.bind(OrderServiceInterface).to(OrderService);
  }
}
