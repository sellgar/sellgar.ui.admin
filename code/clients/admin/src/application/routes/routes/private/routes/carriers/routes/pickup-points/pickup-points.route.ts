import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

import { pickupPointRouting } from './routing/pickup-point';

export const carrierPickupPointsRoute = new Route({
  token: Tokens.CarrierPickupPointsRoute,
  address: segments(param('carrierUuid'), 'pickup-points'),
  load: () => import('@module/carrier-pickup-points'),
  routing: [pickupPointRouting],
});
