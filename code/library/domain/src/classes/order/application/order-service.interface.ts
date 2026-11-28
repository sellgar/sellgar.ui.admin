import type { OrderDetailEntity } from '../domain/order-detail.entity.ts';
import type { OrderPageEntity } from '../domain/order-page.entity.ts';
import type { OrderQueryInput } from '../data/gateway/input/order-query.input.ts';
import type { ManageOrderInput } from '../data/gateway/input/manage-order.input.ts';

export abstract class OrderServiceInterface {
  abstract getAll(query?: OrderQueryInput): Promise<OrderPageEntity>;
  abstract findByUuid(uuid: string): Promise<OrderDetailEntity>;
  abstract manage(uuid: string, input: ManageOrderInput): Promise<OrderDetailEntity>;
}
