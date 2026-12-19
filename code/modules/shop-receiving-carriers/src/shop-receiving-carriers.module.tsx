import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopReceivingCarriersBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(ShopReceivingCarriersBindings)
@Module({ view: ModuleView })
export class ShopReceivingCarriersModule {}
