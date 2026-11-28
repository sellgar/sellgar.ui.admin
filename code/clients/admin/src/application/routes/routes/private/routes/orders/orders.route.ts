import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
import { orderReviewRoute } from './routes/review/review.route';

export const ordersRoute = new Route({
  token: Tokens.OrdersRoute,
  address: segments('orders'),
  load: () => import('@module/orders'),
  routes: [orderReviewRoute],
});
