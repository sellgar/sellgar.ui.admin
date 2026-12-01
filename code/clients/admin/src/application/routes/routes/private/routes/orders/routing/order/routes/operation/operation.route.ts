import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const orderOperationRoute = new Route({
  token: Tokens.OrderOperationRoute,
  address: segments('order', param('uuid'), param('kind')),
  load: () => import('@frame/order-operation'),
});
