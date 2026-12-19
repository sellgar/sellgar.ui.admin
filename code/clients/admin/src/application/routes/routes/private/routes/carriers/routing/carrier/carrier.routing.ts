import { Router } from '@sellgar/app/react';

import { carrierCreateRoute } from './routes/create';
import { carrierModifyRoute } from './routes/modify';

export const carrierRouting = new Router({ routes: [carrierCreateRoute, carrierModifyRoute] });
