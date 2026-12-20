import * as Tokens from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';

export const receivingRoutes = [
  new Route({
    token: Tokens.ShopReceivingRoute,
    address: segments('shop', param('shopUuid'), 'receiving'),
    load: () => import('@frame/shop-receiving'),
  }),
];
