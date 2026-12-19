import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopCarrierModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(ShopCarrierModifyBindings)
@Module({ view: FrameView })
export class ShopCarrierModifyFrame {}
