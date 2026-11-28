import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
import { orderRouting } from '../../routing/order/order.routing';

export const orderReviewRoute = new Route({
  token: Tokens.OrderReviewRoute,
  address: segments(param('uuid')),
  load: () => import('@module/order-review'),
  routing: [orderRouting],
});
