import { ShopReceivingCarriersRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
import { settingsRouting } from './routing/settings';
export const carriersRoute = new Route({
  token: ShopReceivingCarriersRoute,
  address: segments(param('shopUuid'), 'receiving', 'carriers'),
  load: () => import('@module/shop-receiving-carriers'),
  routing: [settingsRouting],
});
