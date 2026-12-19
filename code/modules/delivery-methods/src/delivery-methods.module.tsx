import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { DeliveryMethodsBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(DeliveryMethodsBindings)
@Module({ view: ModuleView })
export class DeliveryMethodsModule {}
