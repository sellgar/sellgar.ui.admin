import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

import { optionsRoute } from './routes/receiving';
import { carriersRoute } from './routes/receiving-carriers';
import { pointsRoute } from './routes/pickup-points';

import { shopRouting } from './routing/shop';

export const shopsRoute = new Route({
  token: Tokens.ShopsRoute,
  address: segments('shops'),
  load: () => import('@module/shops'),
  routing: [shopRouting],
  routes: [optionsRoute, carriersRoute, pointsRoute],
});
