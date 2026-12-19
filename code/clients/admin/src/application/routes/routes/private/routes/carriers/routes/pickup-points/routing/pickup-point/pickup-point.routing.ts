import { Router } from '@sellgar/app/react';

import { pickupPointCreateRoute } from './routes/create';
import { pickupPointModifyRoute } from './routes/modify';

export const pickupPointRouting = new Router({ routes: [pickupPointCreateRoute, pickupPointModifyRoute] });
