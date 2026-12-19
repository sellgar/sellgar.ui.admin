import { Router } from '@sellgar/app/react';

import { deliveryMethodModifyRoute } from './routes/modify';

export const deliveryMethodRouting = new Router({ routes: [deliveryMethodModifyRoute] });
