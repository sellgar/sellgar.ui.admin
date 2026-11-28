import type { ControllerArgs, QueryValue, WithPayload } from '@sellgar/app';

import { OrderSearchQuery } from './query/order-search.query.ts';

export abstract class SearchControllerInterface {
  abstract loader(): QueryValue<OrderSearchQuery>;
  abstract action(args: ControllerArgs<WithPayload<OrderSearchQuery>>): Promise<void>;
}
