import { Inject, Injectable } from '@sellgar/app';

import type { OrderDetailEntity } from '../domain/order-detail.entity.ts';
import type { OrderPageEntity } from '../domain/order-page.entity.ts';
import type { OrderQueryInput } from '../data/gateway/input/order-query.input.ts';
import type { ManageOrderInput } from '../data/gateway/input/manage-order.input.ts';
import { OrderGatewayInterface } from '../data/gateway/order-gateway.interface.ts';
import { OrderServiceInterface } from './order-service.interface.ts';

@Injectable()
export class OrderService implements OrderServiceInterface {
  constructor(@Inject(OrderGatewayInterface) private readonly orders: OrderGatewayInterface) {}

  getAll(query?: OrderQueryInput): Promise<OrderPageEntity> {
    return this.orders.getAll(query);
  }

  findByUuid(uuid: string): Promise<OrderDetailEntity> {
    return this.orders.findByUuid(uuid);
  }

  manage(uuid: string, input: ManageOrderInput): Promise<OrderDetailEntity> {
    return this.orders.manage(uuid, input);
  }
}
