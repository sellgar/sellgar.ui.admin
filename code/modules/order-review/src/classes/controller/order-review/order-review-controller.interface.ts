import type { OrderDetailEntity, ManageOrderInput } from '@library/domain';
import type { OrderReviewRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams } from '@sellgar/app';

export abstract class OrderReviewControllerInterface {
  abstract loader(args: ControllerArgs<WithParams<RouteParams<typeof OrderReviewRoute>>>): Promise<OrderDetailEntity>;
  abstract openOperation(uuid: string, kind: ManageOrderInput['kind']): Promise<void>;
  abstract refresh(): Promise<void>;
}
