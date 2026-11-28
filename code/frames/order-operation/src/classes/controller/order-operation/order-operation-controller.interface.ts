import type { OrderOperationRoute } from '@library/route-tokens';
import type { ControllerArgs, RouteParams, WithParams, WithPayload } from '@sellgar/app';

import type { OrderOperationDataEntity } from './domain/order-operation-data.entity.ts';
import type { OrderOperationInput } from './input/order-operation.input.ts';

export abstract class OrderOperationControllerInterface {
  abstract loader(
    args: ControllerArgs<WithParams<RouteParams<typeof OrderOperationRoute>>>,
  ): Promise<OrderOperationDataEntity>;
  abstract action(
    args: ControllerArgs<WithPayload<OrderOperationInput, WithParams<RouteParams<typeof OrderOperationRoute>>>>,
  ): Promise<void>;
  abstract close(): Promise<void>;
}
