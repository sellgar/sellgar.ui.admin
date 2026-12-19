import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { CarrierPickupPointModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(CarrierPickupPointModifyBindings)
@Module({ view: FrameView })
export class CarrierPickupPointModifyFrame {}
