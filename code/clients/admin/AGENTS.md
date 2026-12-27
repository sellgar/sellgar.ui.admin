# AGENTS

## Зона ответственности

`clients/admin` - host-приложение и composition root.

## Владеет

- Запуск приложения: `src/main.tsx`, `src/bootstrap.tsx`.
- Композиция runtime: `src/application/admin.application.tsx`.
- Host-level bindings: `src/application/bindings`.
- Auth policies маршрутов: `src/application/policies`.
- Initializers приложения: `src/application/initializers`.
- Application-level presentations: `src/application/presentations`.
- Подключение `@feature/service-worker` через `app.features`.
- Подключение `@reporter/sentry` до `compose()` в bootstrap; конфигурация и ответственность описаны в `reporters/sentry/AGENTS.md`.
- Подключение пресета `@feature/service-worker/vite` в `vite.config.ts`; правила
  регистрации, активации и кеширования принадлежат фиче. Manifest и иконки — приложению.
- Глобальные стили: `src/styles/index.css`.

## Локальный кабинет с backend в VM

- `public/config.js` использует относительный `GATEWAY_API=/api/admin`.
- Vite проксирует `/api/admin/*` на `http://127.0.0.1:4020/*` через существующий
  туннель Admin gateway. Перед запуском проверить доступность `/health` на этом порту.
- Браузер обращается к API на origin локальной админки. CORS и cookie-политику
  работающего gateway в VM для локальной разработки не изменять.
- Кеш зависимостей Vite по умолчанию находится внутри проекта. Для параллельного
  watcher задаётся отдельный `ADMIN_VITE_CACHE_DIR`; общий `/tmp/.vite` с другими
  приложениями использовать нельзя — их оптимизированные зависимости конфликтуют.

## Правила

- Не добавлять сюда feature UI и business logic.
- Здесь только регистрируются modules и frames; реализация живет в `modules/*` или `frames/*`.
- Для routing, policies и application composition использовать primitives из `@sellgar/app`.
- Каталоги `src/application/routes` повторяют дерево деклараций: каждый узел
  содержит `*.route.ts` или `*.routing.ts` и фасад `index.ts`.
- Router вариантов товара зарегистрирован один раз на общем ProductsRoute:
  drawer доступен поверх списка и карточки товара, сохраняет активную основную страницу.
- Дочерние `Route` находятся в `routes/` своего владельца, вложенные `Router` —
  в его `routing/`. Создавать эти каталоги только при наличии дочерних узлов.
- Родитель импортирует именованные декларации дочерних узлов через фасады
  каталогов: `routes: [shopsRoute, productsRoute]`, `routing: [shopRouting]`.
  Декларации не хранят состояние выполнения; его изоляцией владеет framework runtime.
- Host bindings ограничивать application-wide/domain infrastructure.
- Recovery защищённой сессии при 401 принадлежит `RequestExecutor` из
  `@sellgar/app`. Host application предоставляет только реализацию
  `SessionExpirationNotifierInterface` через application-wide binding; не
  подписываться на внутренние runtime errors отдельным initializer.
- Диалоги host-level user request строить через `UserRequestFeature` и
  components из `@sellgar/kit`, не через самописные overlays.
