import { Router } from '@sellgar/app/react';
import { createRoute } from './routes/create';
import { modifyRoute } from './routes/modify';
export const settingsRouting = new Router({ routes: [createRoute, modifyRoute] });
