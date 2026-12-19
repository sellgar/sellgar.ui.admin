import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { DeliveryMethodModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(DeliveryMethodModifyBindings)
@Module({ view: FrameView })
export class DeliveryMethodModifyFrame {}
