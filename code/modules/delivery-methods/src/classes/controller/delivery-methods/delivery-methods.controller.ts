import { FulfillmentServiceInterface } from '@library/domain';
import { Controller, Inject } from '@sellgar/app';

import { DeliveryMethodsControllerInterface } from './delivery-methods-controller.interface.ts';

@Controller()
export class DeliveryMethodsController implements DeliveryMethodsControllerInterface {
  constructor(@Inject(FulfillmentServiceInterface) private readonly fulfillment: FulfillmentServiceInterface) {}

  loader() {
    return this.fulfillment.methods();
  }
}
