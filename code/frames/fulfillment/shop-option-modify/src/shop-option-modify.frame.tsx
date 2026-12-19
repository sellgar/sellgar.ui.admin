import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/react';

import { ShopOptionModifyBindings } from './classes/classes.bindings.ts';
import { FrameView } from './view/frame.view.tsx';

@UseBindings(ShopOptionModifyBindings)
@Module({ view: FrameView })
export class ShopOptionModifyFrame {}
