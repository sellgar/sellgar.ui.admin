import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ThemeStoreInterface } from './classes/store/theme/theme-store.interface.ts';
import { ThemeStore } from './classes/store/theme/theme.store.ts';

export class ThemeApplicationBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(ThemeStoreInterface).to(ThemeStore).inSingletonScope();
  }
}
