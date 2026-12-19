import { ShopReceivingOptionsRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
import { settingsRouting } from './routing/settings';
export const optionsRoute = new Route({
  token: ShopReceivingOptionsRoute,
  address: segments(param('shopUuid'), 'receiving'),
  load: () => import('@module/shop-receiving-options'),
  routing: [settingsRouting],
});
