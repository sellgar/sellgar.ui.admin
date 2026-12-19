import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const deliveryMethodModifyRoute = new Route({
  token: Tokens.DeliveryMethodModifyRoute,
  address: segments('method', param('code')),
  load: () => import('@frame/delivery-method-modify'),
});
