import { Router } from '@sellgar/app/react';

import { orderOperationRoute } from './routes/operation';
import { orderReviewRoute } from './routes/review';

export const orderRouting = new Router({
  routes: [orderOperationRoute, orderReviewRoute],
});
