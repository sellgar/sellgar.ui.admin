import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopPickupPointsBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(ShopPickupPointsBindings)
@Module({ view: ModuleView })
export class ShopPickupPointsModule {}
