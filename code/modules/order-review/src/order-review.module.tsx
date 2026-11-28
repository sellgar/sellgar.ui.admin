import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { OrderReviewBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(OrderReviewBindings)
@Module({ view: ModuleView })
export class OrderReviewModule {}
