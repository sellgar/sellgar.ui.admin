import * as Tokens from '@library/route-tokens';
import { segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const carrierCreateRoute = new Route({
  token: Tokens.CarrierCreateRoute,
  address: segments('carrier', 'create'),
  load: () => import('@frame/carrier-modify'),
});
