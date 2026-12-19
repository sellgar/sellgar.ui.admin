import { ShopPickupPointCreateRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
export const createRoute = new Route({
  token: ShopPickupPointCreateRoute,
  address: segments('shop-point', param('shopUuid'), 'create'),
  load: () => import('@frame/shop-pickup-point-modify'),
});
