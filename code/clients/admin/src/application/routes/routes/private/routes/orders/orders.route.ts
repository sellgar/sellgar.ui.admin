import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

import { orderRouting } from './routing/order';

export const ordersRoute = new Route({
  token: Tokens.OrdersRoute,
  address: segments('orders'),
  load: () => import('@module/orders'),
  routing: [orderRouting],
});
