import { ShopPickupPointsRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
import { settingsRouting } from './routing/settings';
export const pointsRoute = new Route({
  token: ShopPickupPointsRoute,
  address: segments(param('shopUuid'), 'receiving', 'pickup-points'),
  load: () => import('@module/shop-pickup-points'),
  routing: [settingsRouting],
});
