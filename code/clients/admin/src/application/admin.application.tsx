import { UseBindings } from '@sellgar/app';
import {
  Metadata,
  Application,
  NavigationBlockerFeature,
  NavigationBlockerPresentation,
  UserRequestFeature,
  UserRequestPresentation,
} from '@sellgar/app/react';
import type { ApplicationConfiguratorInterface } from '@sellgar/app/react';

import { ThemeInitializer } from '@widget/theme';

import { MainLayout } from '@layout/main';
import { ServiceWorkerFeature, ServiceWorkerPresentation } from '@feature/service-worker';

import { Exception, Failed } from './components/exception';
import { Loading } from './components/loading';
import { NotFound } from './components/not-found';
import { Splash } from './components/splash';

import { AdminBindings } from './bindings';
import { ResolveAuthStateInitializer } from './initializers';
import { ServiceWorkerNotificationView } from './presentations/service-worker';
import { AlertUserRequestView, ConfirmUserRequestView } from './presentations/user-request';
import { NavigationBlockerView } from './presentations/navigation-blocker';
import { createAdminRouter } from './routes';
import { DrawerShell } from './shells/drawer';

@Metadata({
  title: import.meta.env['VITE_WEBSITE_NAME'],
})
@UseBindings(AdminBindings)
export class AdminApplication extends Application {
  protected configure(app: ApplicationConfiguratorInterface): void {
    app.components({
      splash: <Splash />,
      fallback: <Loading />,
      exception: <Exception />,
      failed: <Failed />,
      notFound: <NotFound />,
    });

    app.layouts([MainLayout]);

    app.features([
      NavigationBlockerFeature.configure({
        presentation: NavigationBlockerPresentation.define(NavigationBlockerView),
      }),
      ServiceWorkerFeature.configure({
        presentation: ServiceWorkerPresentation.define((registry) => {
          registry.notification(ServiceWorkerNotificationView);
        }),
      }),
      UserRequestFeature.configure({
        presentation: UserRequestPresentation.define((registry) => {
          registry.alert(AlertUserRequestView);
          registry.confirm(ConfirmUserRequestView);
        }),
      }),
    ]);

    app.routing({
      shell: DrawerShell,
    });

    app.initializers([ThemeInitializer, ResolveAuthStateInitializer]);

    app.router(createAdminRouter());
  }
}
