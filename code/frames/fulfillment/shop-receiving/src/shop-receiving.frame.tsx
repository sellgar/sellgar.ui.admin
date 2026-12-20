import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopReceivingBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(ShopReceivingBindings)
@Module({ view: FrameView })
export class ShopReceivingFrame {}
