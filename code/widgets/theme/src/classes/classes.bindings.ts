import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ThemeControllerInterface } from './controller/theme/theme-controller.interface.ts';
import { ThemeController } from './controller/theme/theme.controller.ts';

export class ThemeBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ThemeControllerInterface).to(ThemeController);
  }
}
