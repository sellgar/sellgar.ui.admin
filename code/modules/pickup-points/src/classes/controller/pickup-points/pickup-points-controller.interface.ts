import type { PickupPointPageEntity } from '@library/domain';

export abstract class PickupPointsControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(): Promise<PickupPointPageEntity>;
}
