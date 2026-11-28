import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { OrderOperationBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(OrderOperationBindings)
@Module({ view: FrameView })
export class OrderOperationFrame {}
