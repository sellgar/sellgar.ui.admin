import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

import { carrierRouting } from './routing/carrier';
import { carrierPickupPointsRoute } from './routes/pickup-points';

export const carriersRoute = new Route({
  token: Tokens.CarriersRoute,
  address: segments('carriers'),
  load: () => import('@module/carriers'),
  routing: [carrierRouting],
  routes: [carrierPickupPointsRoute],
});
