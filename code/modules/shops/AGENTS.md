# AGENTS

## Зона ответственности

`@module/shops` владеет route списка магазинов `/shops`.

## Правила

- Loader списка магазинов и route UI держать здесь.
- Store item behavior сюда не относится; складские позиции принадлежат `@module/store` и `@frame/store-modify`.
- Domain shop services использовать через package-local controller bindings.
- Использовать новый `Table` из `@sellgar/kit/table`: внешний вертикальный scroll owner,
  виртуализация, встроенная идентификация строк по объектам, размер строк `lg`.
- Название — auto, ИНН имеет ширину var(--numbers-144). Resize выключен.
- Ячейки получают `ShopEntity` через `Cell.render`, без legacy `useCellData`.
- Клик строки открывает `ShopReviewRoute`; фильтр списка остаётся у `ShopController`.

- Догрузка: module-scoped singleton Collector, порции по 50, nextToken до null. Table.lastRowTrigger запускает общий useRevalidate() модуля; loading показывает штатный прогресс. Ошибка не продвигает курсор и не удаляет накопленные данные.
- При изменении query-фильтра контроллер начинает новую коллекцию; страницы разных выборок не объединяются.

- Список содержит только название и ИНН; клик строки открывает карточку. Настройки получения доступны из карточки Shop, без отдельной колонки, счётчиков или кнопки в списке.
- Loader использует только ShopService и возвращает ShopResultEntity; данных Fulfillment в нём нет.
