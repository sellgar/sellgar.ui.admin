import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const pickupPointCreateRoute = new Route({
  token: Tokens.CarrierPickupPointCreateRoute,
  address: segments('point', param('carrierUuid'), 'create'),
  load: () => import('@frame/carrier-pickup-point-modify'),
});
