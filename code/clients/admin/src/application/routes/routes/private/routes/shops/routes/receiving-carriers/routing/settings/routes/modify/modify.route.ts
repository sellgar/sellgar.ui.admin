import { ShopCarrierModifyRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
export const modifyRoute = new Route({
  token: ShopCarrierModifyRoute,
  address: segments('shop-carrier', param('shopUuid'), param('carrierUuid')),
  load: () => import('@frame/shop-carrier-modify'),
});
