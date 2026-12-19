import type { CarrierPageEntity } from '@library/domain';

export abstract class CarriersControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(): Promise<CarrierPageEntity>;
}
