import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { OrdersBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(OrdersBindings)
@Module({ view: ModuleView })
export class OrdersModule {}
