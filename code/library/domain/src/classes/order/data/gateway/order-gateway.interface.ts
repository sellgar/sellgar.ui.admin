import type { OrderDetailEntity } from '../../domain/order-detail.entity.ts';
import type { OrderPageEntity } from '../../domain/order-page.entity.ts';
import type { OrderQueryInput } from './input/order-query.input.ts';
import type { ManageOrderInput } from './input/manage-order.input.ts';

export abstract class OrderGatewayInterface {
  abstract getAll(query?: OrderQueryInput): Promise<OrderPageEntity>;
  abstract findByUuid(uuid: string): Promise<OrderDetailEntity>;
  abstract manage(uuid: string, input: ManageOrderInput): Promise<OrderDetailEntity>;
}
