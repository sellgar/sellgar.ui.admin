import { UseBindings } from '@sellgar/app';
import { Widget, WidgetDefinition } from '@sellgar/app/react';

import type { ThemeWidgetProps } from './classes/controller/theme/dto/theme-widget-props.dto.ts';
import { ThemeBindings } from './classes/classes.bindings.ts';

import { WidgetView } from './view/widget.view.tsx';

@UseBindings(ThemeBindings)
@Widget<ThemeWidgetProps>({
  view: WidgetView,
})
export class ThemeWidget extends WidgetDefinition<ThemeWidgetProps> {}
