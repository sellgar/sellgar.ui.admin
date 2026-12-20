import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route, Router } from '@sellgar/app/react';

import { deliveryMethodModifyRoute } from './routes/modify';

export const deliveryMethodRouting = new Router({
  routes: [
    new Route({
      token: Tokens.DeliveryMethodCreateRoute,
      address: segments('delivery-method', 'new'),
      load: () => import('@frame/delivery-method-modify'),
    }),
    deliveryMethodModifyRoute,
  ],
});
