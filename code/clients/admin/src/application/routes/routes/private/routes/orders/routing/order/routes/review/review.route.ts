import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const orderReviewRoute = new Route({
  token: Tokens.OrderReviewRoute,
  address: segments('order', param('uuid')),
  load: () => import('@frame/order-review'),
});
