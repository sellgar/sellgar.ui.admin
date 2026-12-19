import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { CarrierModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(CarrierModifyBindings)
@Module({ view: FrameView })
export class CarrierModifyFrame {}
