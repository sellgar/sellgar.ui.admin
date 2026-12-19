import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { FulfillmentServiceInterface } from './application/fulfillment-service.interface.ts';
import { FulfillmentService } from './application/fulfillment.service.ts';
import { FulfillmentGatewayInterface } from './data/gateway/fulfillment-gateway.interface.ts';
import { FulfillmentGateway } from './data/gateway/fulfillment.gateway.ts';

export class FulfillmentBinding extends BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(FulfillmentGatewayInterface).to(FulfillmentGateway);
    registry.bind(FulfillmentServiceInterface).to(FulfillmentService);
  }
}
