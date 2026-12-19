import { ShopOptionModifyRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route } from '@sellgar/app/react';
export const modifyRoute = new Route({
  token: ShopOptionModifyRoute,
  address: segments('option', param('shopUuid'), param('code')),
  load: () => import('@frame/shop-option-modify'),
});
