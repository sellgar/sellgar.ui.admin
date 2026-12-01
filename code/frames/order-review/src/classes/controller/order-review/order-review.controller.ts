import { OrderServiceInterface } from '@library/domain';
import type { ManageOrderInput } from '@library/domain';
import { OrderOperationRoute } from '@library/route-tokens';
import { Controller, Inject, NavigateServiceInterface, RevalidateServiceInterface } from '@sellgar/app';

import { OrderReviewControllerInterface } from './order-review-controller.interface.ts';

@Controller()
export class OrderReviewController implements OrderReviewControllerInterface {
  private timer: ReturnType<typeof setTimeout> | undefined;
  private disposed = false;

  constructor(
    @Inject(OrderServiceInterface) private readonly orders: OrderServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(RevalidateServiceInterface) private readonly revalidate: RevalidateServiceInterface,
  ) {}

  async loader(args: Parameters<OrderReviewControllerInterface['loader']>[0]) {
    clearTimeout(this.timer);
    const order = await this.orders.findByUuid(args.params.uuid);
    if (!this.disposed && (order.management.inProcess || order.status === 'processing')) {
      this.timer = setTimeout(() => void this.refresh().catch(() => undefined), 2000);
    }
    return order;
  }

  openOperation(uuid: string, kind: ManageOrderInput['kind']): Promise<void> {
    return this.navigate.to(OrderOperationRoute, { params: { uuid, kind }, revalidate: false });
  }

  refresh(): Promise<void> {
    return this.revalidate.revalidate();
  }

  dispose(): void {
    this.disposed = true;
    clearTimeout(this.timer);
  }
}
