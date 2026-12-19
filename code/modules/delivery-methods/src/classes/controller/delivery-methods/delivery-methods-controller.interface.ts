import type { DeliveryMethodEntity } from '@library/domain';

export abstract class DeliveryMethodsControllerInterface {
  abstract loader(): Promise<DeliveryMethodEntity[]>;
}
