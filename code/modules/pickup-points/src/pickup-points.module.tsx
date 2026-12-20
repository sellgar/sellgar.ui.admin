import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { PickupPointsBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(PickupPointsBindings)
@Module({ view: ModuleView })
export class PickupPointsModule {}
