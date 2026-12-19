import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopPickupPointModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(ShopPickupPointModifyBindings)
@Module({ view: FrameView })
export class ShopPickupPointModifyFrame {}
