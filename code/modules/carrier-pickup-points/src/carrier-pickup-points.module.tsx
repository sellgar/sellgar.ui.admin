import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { CarrierPickupPointsBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(CarrierPickupPointsBindings)
@Module({ view: ModuleView })
export class CarrierPickupPointsModule {}
