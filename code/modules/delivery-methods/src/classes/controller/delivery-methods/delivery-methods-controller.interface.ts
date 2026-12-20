import type { DeliveryMethodPageEntity } from '@library/domain';

export abstract class DeliveryMethodsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(): Promise<DeliveryMethodPageEntity>;
}
