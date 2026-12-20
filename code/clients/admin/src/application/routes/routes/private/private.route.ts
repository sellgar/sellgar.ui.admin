import { Route, Router } from '@sellgar/app/react';

import { NavigateLayout } from '@layout/navigate';
import * as Tokens from '@library/route-tokens';

import { RequireAuthenticatedSessionPolicy } from '../../../policies';
import { brandsRoute } from './routes/brands';
import { cartsRoute } from './routes/carts';
import { categoriesRoute } from './routes/categories';
import { ordersRoute } from './routes/orders';
import { pickupPointsRoute } from './routes/pickup-points';
import { productsRoute } from './routes/products';
import { propertiesRoute } from './routes/properties';
import { shopsRoute } from './routes/shops';
import { storeRoute } from './routes/store';
import { templatesRoute } from './routes/templates';
import { unitsRoute } from './routes/units';

export const privateRoute = new Route({
  defaultTo: Router.firstAvailable(),
  canMatch: [
    RequireAuthenticatedSessionPolicy.configure().onFail(
      Router.redirectTo(Tokens.SignInRoute, {
        replace: true,
        saveCurrentLocation: true,
      }),
    ),
  ],
  layouts: [NavigateLayout],
  routes: [
    shopsRoute,
    templatesRoute,
    productsRoute,
    storeRoute,
    cartsRoute,
    ordersRoute,
    brandsRoute,
    categoriesRoute,
    unitsRoute,
    propertiesRoute,
    pickupPointsRoute,
  ],
});
