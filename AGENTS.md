# AGENTS

## Назначение

Краткий контекст проекта для агентской работы в `sellgar.ui.admin`.

## Организация репозитория

- Исходники и корень Yarn находятся в `code/`; команды Yarn выполнять из него.
- Dockerfile и `.dockerignore` находятся в корне; Docker build context — корень.
- Nginx: `code/clients/admin/nginx/nginx.conf` и `conf.d/default.conf`.
- CI: `.github/workflows/ci.yml`.
- Helm values: `helm/values.app.yaml`, `helm/dev/values.yaml`, `helm/prod/values.yaml`.
  Общий chart находится в `sellgar.infrastructure/charts/application`.
  Не создавать собственные Kubernetes templates или каталог `deploy/` в админке.
  ConfigMap с `config.js` описывается в `environmentFile` values соответствующей среды.
- Документация и Git-конфигурация остаются в корне.

## Кратко

- Монорепа Yarn workspaces, основной клиент: `code/clients/admin` (Vite + React 19).
- Runtime приложения: `@sellgar/app`; DI bindings лежат рядом с application/modules/frames/widgets.
- Route tokens принадлежат отдельному пакету `@library/route-tokens`.
- UI kit: `@sellgar/kit`; иконки брать из `@sellgar/kit/icons`, не из font-class API.
- Домен и HTTP: `@library/domain`.
- У товара `brandCode` — идентификатор для команд, `brand` — данные справочника.
  Подпись бренда берётся из `brand.name`, без дополнительного запроса из view.
- У характеристик `unitCode` — идентификатор для команд, `unit` — данные справочника.
  Значения и поля ввода показывают `unit.symbol`, сведения о свойстве — `unit.name`
  и `unit.symbol`. Коды не используются как подписи единиц.
- Вся документация пишется на русском языке; paths, package names, команды и API identifiers оставлять как code literals.

## Входные точки

- `code/clients/admin/src/main.tsx` - глобальные стили и bootstrap.
- `code/clients/admin/src/bootstrap.tsx` - создание `AdminApplication` и React root.
- `code/clients/admin/src/application/admin.application.tsx` - application-wide components, shell, initializers и features.
- `code/clients/admin/src/application/routes` - route graph и nested routing.
- `code/clients/admin/src/application/bindings/admin.bindings.ts` - host-level bindings.
- `code/features/service-worker` - application feature регистрации и обновления service worker.
- `code/clients/admin/src/styles/index.css` - глобальные стили.

## Роутинг

- Route graph создаётся в `code/clients/admin/src/application/routes` и подключается в `AdminApplication`.
- Публичный route: `/sign-in`.
- Приватные routes под `NavigateLayout`: `/`, `/shops`, `/products`, `/store`, `/carts`, `/orders`, `/brands`, `/categories`, `/units`, `/properties`, `/delivery-methods`, `/pickup-points`.
- Получение магазина — один frame `/shops#shop/:shopUuid/receiving`, вход из карточки Shop. Одна форма с двумя плоскими NewSelectList.Multiple: два системных способа pickup/courier и ПВЗ для самовывоза. Отдельного раздела CRUD способов нет. ПВЗ имеет собственный адрес в Fulfillment; зависимости от Shop addresses или перевозчика нет.
- В списке магазинов только название и ИНН. Сведения и кнопки настройки получения в его строки не добавлять; список не обращается к Fulfillment.
- Выбор способов/ПВЗ меняется только локально через react-hook-form; одна кнопка сохраняет оба списка единым пакетом. Автоприменение Checkbox и постоянная кнопка «Обновить» запрещены.
- Не добавлять shared FrameHeading/NavigationList: использовать штатные элементы кита и существующие wrappers.
- Drawer workflows подключаются как nested `Router` через `Route.routing` и открываются только по route tokens.
- Для feature frames используется единый application-level `Drawer` shell. Отдельный Modal shell не создавать.

- Списки, карточки, счетчики и формы используют состав коллекций, полученный от backend. Frontend не скрывает архивные сущности и не отбирает активные варианты самостоятельно: за состав обычных и архивных API отвечает сервис-владелец. Полные domain Entity и интеграционные снимки не обрезаются.
- Архивирование Product/Variant всегда требует UserRequestService.confirm после archiveImpact. Связи Store добавляют предупреждение, отсутствие связей не отменяет подтверждение. Product/Store providers перечитывают обычные API через RevalidateService: полный интеграционный снимок не заменяет состав обычной коллекции. После mutations вариантов также используется обычное чтение вместо updateEntity полным Product.

## Пакеты

- `code/clients/admin` - host и composition root. Не складывать сюда feature logic.
- `code/features/*` - application features с именами `@feature/*`, подключаемые через `app.features`.
- `code/layouts/*` - layout-пакеты.
- `code/modules/*` - route-level feature modules.
- `code/frames/*` - цельные nested drawer workflows с собственными bindings/controller/view.
- `code/widgets/*` - встраиваемые reusable widgets.
- `code/library/*` - общие слои. `code/library/design` не должен зависеть от domain/modules/widgets.
- `code/providers/*` - самостоятельные runtime provider packages с именами `@provider/*`, собственными bindings и concrete realtime Hub adapters.
- `code/library/socket-io` - demand-driven Socket.IO connections без domain-specific контрактов.
- `code/library/sellgar.kit.ui` - nested submodule UI kit; его commit и gitlink admin UI фиксируются раздельно.
- `code/library/sellgar.orm.ui` - nested submodule ORM UI; его commit и gitlink admin UI фиксируются раздельно.
- `code/library/sellgar.app.ui` - единственный активный runtime `@sellgar/app`; nested submodule и источник framework-контракта.
- `code/library/route-tokens` - стабильные route token contracts без зависимости от React/runtime host.
- `code/utils/*` - чистые утилиты.

- Форматирование дат, времени, сумм и телефонов выполняется через `@utils/format`
  (`dateFormat`, `timeFormat`, `amountFormat`, `phoneFormat`), без локальных Intl/moment
  форматтеров в компонентах. Отсутствие значения обрабатывается компонентом до форматирования.
- UUID в browser-коде генерируются через `uuid` из `@utils/generate`, без копий алгоритма
  или отдельных вызовов `crypto.randomUUID()`. Build plugins используют API своей Node-среды.

## Структура feature-пакета

- `src/index.ts` - public export.
- `src/module.tsx` или `src/*frame.tsx` - декларация module/frame.
- `src/classes/*` - controller/interface/bindings.
- `src/view/*` - UI слой.
- `src/requests/*` и `src/hooks/*` - feature-specific запросы и хуки.

## Runtime правила

- Все формы, включая поиск и фильтры, используют `react-hook-form`: `useForm`,
  `FormProvider` и `handleSubmit`. Управляемые компоненты кита подключаются через
  `Controller`/`useController`, нативные поля — через `register`. Не дублировать
  form state в `useState` и не собирать payload через `FormData`.
- Валидация формы задаётся локальной Yup-схемой через `yupResolver`; `noValidate`
  отключает сообщения браузера. Ошибки полей выводятся рядом с ними через
  `Field.Caption`/`Caption` из кита. Проверки controller/backend сохраняются:
  форма не заменяет проверку бизнес-команды.
- Начальные значения берутся из loader data при создании формы; значения фильтров
  синхронизируются через `useForm({ values })`, без effect-based reset.

- Pages используют `@Module` и `@UseBindings`.
- Frames остаются feature-пакетами `code/frames/*`, но runtime-декларация у них единая с modules: `@Module` и
  `@UseBindings`; address и shell задаются route graph/application routing.
- Route identifiers приходят в `ControllerArgs<WithParams<...>>['params']`; тип выводить из token через `RouteParams<typeof Token>`.
- Navigation выполнять через `useNavigate()`/`NavigateServiceInterface` и route token, без строковых URL.
- Табличное открытие drawer делать через click row, если действие является основным для строки.
- Для таблиц использовать новый компонент `Table` из `@sellgar/kit/table`.
- Пустые наборы отображаются штатным Empty таблицы. Особый текст задавать через её слот `Empty`, без отдельных сообщений рядом с таблицей или замены таблицы по условию отсутствия строк.
- Статические декларации `Column` писать без `key`: идентичность задаётся структурой декларации. `key` нужен для динамических коллекций колонок с изменяемым составом или порядком.

## Скрипты

- Запуск админки: `yarn dev:admin_ui`.
- Сборка админки: `yarn build:admin_ui`.
- Тесты: `yarn test`.

## Документация

- Общая карта: `README.md`, `docs/architecture.md`.
- Правила разработки: `docs/development`.
- Агентские инструкции: `docs/agent`.

## Размеры интерфейса

- Во всех собственных стилях размеры, отступы, границы и смещения задаются через существующие токены кита `var(--numbers-X)`. Литералы px разрешены только в условиях `@media`, где CSS custom properties не поддерживаются.
- Типографика задаётся компонентом Typography из кита; не перекрывать её ручным font-size в CSS. Определения токенов внутри самого кита не заменять рекурсивными ссылками.

## Формат стилей

- Для собственных компонентов использовать CSS Modules (`*.module.css`) и нативные возможности CSS. SCSS допустим только при необходимой Sass-логике; Sass-переменные не использовать. Дизайн-значения берутся из CSS custom properties кита.
- Стили приложения и прикладных пакетов переведены на CSS. PostCSS подключён в
  `clients/admin/vite.config.ts` через `@sellgar/kit/postcss`; цепочку кита в
  приложении не дублировать. `@sellgar/app` и его проверки слоёв также используют
  CSS; зависимости от Sass в приложении и фреймворке нет.

- Цена редактируется в каждой учётной записи склада (`records[].currentPrice`); общей формы цены оффера нет. История принадлежит записи. Таблица связи использует готовый priceRange от Store, просмотр учёток показывает точную цену каждой записи.

## Контракт CI/CD

- Отдельный Docker target `tests` и job `unit` обязательны; сборка и деплой зависят от успешных юнит-тестов.
- Миграционного образа и job нет.
- CI/CD и конфигурация описаны в разделе «CI и доставка» README. Python/smoke wrappers удалены; команды Helm/kubectl видны в общих workflows.

## Управление заказами

- `/orders` — список с `items/meta.nextToken`, Collector, Revalidate и загрузкой по последней строке. Карточка `@frame/order-review` открывается поверх списка по `/orders#order/:uuid`; отдельной страницы `/orders/:uuid` нет. `@frame/order-operation` находится в том же nested router по `#order/:uuid/:kind`, используя общий Drawer shell. Кнопка «Назад» и успешная команда возвращают в карточку по OrderReviewRoute.
- Все допущенные в Admin сотрудники могут выполнять операции по прямому решению пользователя. Frontend не передаёт автора; gateway получает actorUuid из проверенной сессии.
- Исходный snapshot и цены не редактируются. Текущие количества/суммы и история приходят от Order. Денежные суммы/версии остаются строками; UI не вычисляет сумму возврата.
- Для adjust/reduce/cancel/fulfill/return/restock/refund обязательны commandId, expectedVersion и причина. Controller сохраняет commandId и исходное намерение на повтор после потерянного ответа; изменять уже отправленное действие незаметно нельзя.
- До оплаты `adjust` передаёт полный целевой состав текущих строк, включая нулевые: количество можно увеличить, уменьшить или восстановить после исключения. Доступность проверяет Store при сохранении, цены и сумма остаются серверными. После успешного сохранения сервер даёт 24 часа на оплату.
- После оплаты `reduce` — отдельный отказ до выдачи с освобождением резерва и возвратом денег; увеличение требует нового заказа. Reduce/fulfill передают итоговые количества, return/restock — положительные изменения. Физическая приёмка возврата на склад отделена от возврата денег.
- Drawer учитывает статус и обработку заказа. При серверном 409 штатный Revalidate загружает актуальный заказ, отклонённое намерение не отправляется повторно: действие нужно открыть заново. В таблице «В заказе» берётся из management.quantity, исходный snapshot сохраняется.
- Страница перечитывает только обрабатываемые операции через Revalidate, timer принадлежит controller и очищается dispose. Начальная загрузка/ошибки принадлежат framework.
- Для отдельного локального контура Vite поддерживает `ADMIN_GATEWAY_URL` и отдельный `ADMIN_VITE_CACHE_DIR` для параллельного watcher; по умолчанию `/api/admin` проксируется на `http://127.0.0.1:4020`. Test harness можно запустить на другом порту без остановки пользовательского окружения.

## Цвета статусных бейджей

Бейджи в списке/карточке заказа, истории операций и вариантах товара используют
общий чистый `statusColorFormat` из `@utils/format` и штатный `Badge.color` кита.
Успех/активность — green; обработка — blue; ожидание оплаты/истечение — orange;
неудача/просрочка — red; черновик/отмена/архив/отключение/неизвестное состояние — gray.
Текст статуса обязателен: цвет не является единственным различием.
Scope: только presentation, без изменения FSM, данных и кита; проверка типов и
визуальная проверка существующих экранов, без UI/component-тестов.

- В списке и карточке заказа отображается `externalUuid` (`7K3M-9R2D`), по нему
  работает серверный поиск. Идентификатор Entity, маршруты, команды и связи
  админки сохраняют внутренний `uuid`.

- В истории заказа `actorType` различает действия сотрудника и покупателя.
  Отмена покупателем показывается как «Покупатель», без подмены его сотрудником.

- Order принимает `partially_returned` и `returned` как серверные статусы
  оформленного частичного/полного возврата. Они не вычисляются по сумме,
  refundedAmount или наличию товара на складе. Финансовый исход не подменяет их.

- Доступность ПВЗ определяется только подключением к магазину при включённом самовывозе. Глобального enabled у записи справочника нет: он удалён из модели, команд и интерфейса. Закрытие ПВЗ требует отдельного процесса и этим флагом не моделируется.

## Доменные ссылки на изображения

Сохранённое вложение передаёт source=s3|external, path, fileName и локальный imageUuid.
UUID не использовать как File lookup/URL. S3 URL — CDN /files/<path>, external URL — path.
Brand/Category допускают максимум одну запись; Variant — несколько. Существующие
FormData сохраняют метаданные ссылки. Framework/Kit и дерево компонентов не меняются.
