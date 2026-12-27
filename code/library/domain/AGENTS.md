# AGENTS

## Зона ответственности

`@library/domain` владеет domain entities, repositories, gateways, services и HTTP helpers.

## Правила

- Backend DTO mapping и HTTP calls держать здесь.
- Stable services/entities экспортировать через `src/index.ts`.
- Не импортировать UI packages, modules, frames, widgets или layouts.
- UI-specific form DTO держать в owning page/frame, если это не настоящий domain contract.
- Разделение backend сервисов отражать явно: catalog product/variant идут через
  product gateway, shop через shop gateway, store product/price/currency через
  store gateway.
- Не переносить legacy product store DTO в новую store model без проверки
  backend-контракта.
- ProductSummaryEntity содержит createdAt/updatedAt с IsDateString: эти даты уже
  возвращает /v2/products, список использует их без загрузки карточек товаров.

## Корзины

- Срез `classes/cart` подключён через `DomainBinding`. Публичный порт —
  `CartServiceInterface`: `getAll`, `findByUuid`, `addItem`, `setItemQuantity`, `removeItem`.
- Источник контракта — административная ветка `/v1/carts` gateway. Список содержит
  `CartSummaryEntity`, карточка — `CartEntity`; результат команды — `CartItemMutationEntity`.
- Карточка и строки списка содержат CartOwnerEntity: kind=user/guest/unknown и nullable user
  с ФИО; optional nullable expiresAt — известный срок гостевой сессии Identity. Источник — локальная проекция Cart через Admin Gateway, не отдельный UI-запрос.
  Отсутствующий owner допустим при независимом обновлении gateway и клиента;
  интерфейс сообщает об отсутствии сведений и не считает владельца гостем.
  Полученный owner проходит вложенную валидацию; лишние поля не сохраняются.
- `addItem` увеличивает количество, `setItemQuantity` задаёт абсолютное значение.
  Технических ключей внутренних команд Cart в frontend Input/DTO нет;
  backend gateway добавляет их при обращении к сервису.
- `version` для изменения/удаления берётся из `CartItemEntity.version`.
  Версии и денежные суммы остаются строками. DELETE передаёт тело JSON.
- Недоступные позиции, сообщения и флаги действий сохраняются из ответа API.
  Ответ команды не подменяет полную карточку; после записи её можно загрузить повторно.
- Приватный клиентский канал `/socket.io/carts` не предназначен для админского
  broadcast-ticket. Административный realtime Cart требует отдельного audience-контракта.
- В Entity нет версий backend-проекций и UUID внутреннего оформления.
  availableQuantity — доступное количество; cartVersion в результате записи —
  версия корзины. itemsCount считает позиции, а не сумму quantity.

## Заказы

- `OrderEntity.owner` сохраняет локальную проекцию клиента из Order: `kind=user/unknown`,
  nullable `user` с `name`, `surname`, `patronymic`. Вложенные данные валидируются;
  отдельных запросов профиля для списка заказов нет. При отсутствии ФИО столбец
  «Клиент» показывает «Не указано»; контакты оформления остаются отдельными полями заказа.

## Fulfillment

- Срез `classes/fulfillment` владеет административным HTTP-контрактом `/v1/fulfillment`, подключается через `FulfillmentBinding` в `DomainBinding`.
- Service/Input — публичная граница, Gateway/DTO — внутренний транспорт. Прямых HTTP-запросов из будущих view и controllers нет.
- UUID контекста передаются маршрутом; actorUuid в frontend Input/DTO отсутствует. Изменения используют стабильный commandId и строковый expectedVersion; `"0"` допустим только для первого per-shop set.
- Отключённые справочные записи и исключённые адреса не фильтруются на frontend: административный состав отдаёт владелец. Форма должна объяснять недоступность такой записи для нового исполнения.
- `Shop.addresses[].uuid` сохраняется в форме и DTO при обновлении существующих адресов. Для новых адресов UUID не генерируется на клиенте.

- Fulfillment: способы pickup/courier фиксированы, публичного CRUD и отдельного списка способов нет. ShopMethodSettings содержит системный код/название и nullable связь магазина; ПВЗ редактируются отдельно и относятся к самовывозу.

## Code категорий Store

Category create/update принимают необязательный code и передают его JSON DTO.
Read CategoryEntity сохраняет code; поле optional только для исторических
category events без code. Актуальные HTTP-ответы Store всегда содержат code.
Формат и уникальность среди соседей задаёт Store; фронт не генерирует code.

- Category images[] использует imageUuid/fileName/sortOrder в read model и
  imageUuid либо File в input. Multipart factory сохраняет File и UUID как у Brand.
  Отсутствие images в update сохраняет фото, [] очищает; старые события принимаются
  без поля. Очистка файлов принадлежит Store outbox/File, не UI.
