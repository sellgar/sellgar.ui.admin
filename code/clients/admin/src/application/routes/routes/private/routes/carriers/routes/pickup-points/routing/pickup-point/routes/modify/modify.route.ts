import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const pickupPointModifyRoute = new Route({
  token: Tokens.CarrierPickupPointModifyRoute,
  address: segments('point', param('carrierUuid'), param('uuid')),
  load: () => import('@frame/carrier-pickup-point-modify'),
});
