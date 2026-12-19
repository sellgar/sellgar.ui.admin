import { ShopPickupPointModifyRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
export const modifyRoute = new Route({
  token: ShopPickupPointModifyRoute,
  address: segments('shop-point', param('shopUuid'), param('uuid')),
  load: () => import('@frame/shop-pickup-point-modify'),
});
