import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopReceivingOptionsBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(ShopReceivingOptionsBindings)
@Module({ view: ModuleView })
export class ShopReceivingOptionsModule {}
