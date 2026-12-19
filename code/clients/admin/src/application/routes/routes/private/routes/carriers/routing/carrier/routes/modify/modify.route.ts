import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const carrierModifyRoute = new Route({
  token: Tokens.CarrierModifyRoute,
  address: segments('carrier', param('uuid')),
  load: () => import('@frame/carrier-modify'),
});
