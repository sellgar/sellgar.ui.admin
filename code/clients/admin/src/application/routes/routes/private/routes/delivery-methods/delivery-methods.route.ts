import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

import { deliveryMethodRouting } from './routing/delivery-method';

export const deliveryMethodsRoute = new Route({
  token: Tokens.DeliveryMethodsRoute,
  address: segments('delivery-methods'),
  load: () => import('@module/delivery-methods'),
  routing: [deliveryMethodRouting],
});
