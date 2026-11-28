import type { OrderPageEntity } from '@library/domain';

export abstract class OrderControllerInterface {
  abstract readonly hasMore: boolean;
  abstract loader(): Promise<OrderPageEntity>;
  abstract open(uuid: string): Promise<void>;
}
