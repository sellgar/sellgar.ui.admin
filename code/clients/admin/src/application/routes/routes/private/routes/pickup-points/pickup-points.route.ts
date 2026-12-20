import * as Tokens from '@library/route-tokens';
import { segments, param } from '@sellgar/app';
import { Route, Router } from '@sellgar/app/react';

export const pickupPointsRoute = new Route({
  token: Tokens.PickupPointsRoute,
  address: segments('pickup-points'),
  load: () => import('@module/pickup-points'),
  routing: [
    new Router({
      routes: [
        new Route({
          token: Tokens.PickupPointCreateRoute,
          address: segments('pickup-point', 'new'),
          load: () => import('@frame/pickup-point-modify'),
        }),
        new Route({
          token: Tokens.PickupPointModifyRoute,
          address: segments('pickup-point', param('uuid')),
          load: () => import('@frame/pickup-point-modify'),
        }),
      ],
    }),
  ],
});
