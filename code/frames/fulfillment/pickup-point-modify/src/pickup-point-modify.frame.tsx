import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { PickupPointModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(PickupPointModifyBindings)
@Module({ view: FrameView })
export class PickupPointModifyFrame {}
