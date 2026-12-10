# AGENTS

## Зона ответственности

`@module/products` владеет route списка товаров.

## Правила

- Loader списка товаров, List и header держать здесь.
- Для edit переходить на `/products/:uuid`, для create - на `/products/create`.
- Экран списка использует геометрический срез `Table` из `@sellgar/kit/table`: внешний scroll owner, виртуализация и встроенная идентификация строк по объектам, без `data.getRowId`.
- ModuleView → Content → List. Компонент модуля не называется Table и использует
  Table из кита без алиаса. Resize включён только у колонки «Товар».
- Основные колонки: товар, состояние, бренд, обновлён, создан. Даты — общий DateTime
  из @library/design. Состояния — Badge и существующие statusColorFormat/variantStatusFormat.
- Name объединяет Button.Icon size=xs style=secondary, название и Badge количества
  вариантов. Раскрытие — публичный useRowExpanded; клик по кнопке не запускает row click.
- Expand выводит локальный Variants — Table size=sm surface=embedded без Head, отдельной рамки
  и собственной прокрутки. Строки берутся из product.variants ответа списка без запросов.
- List создаёт useColumnRef для родительских колонок. Имя/состояние вариантов наследуют
  ширины соответствующих колонок через inherit; обычная пустая колонка компенсации
  занимает остаток через авторасчёт. Поля товара в вариантах не повторяются, variant имеет name/status.
- Общая таблица имеет size=md. Ячейки не добавляют собственный боковой padding.
- Row click является primary open/edit action для product rows. Клик по строке вложенного
  варианта вызывает ProductController.openVariant и открывает ProductVariantReviewRoute
  через NavigateService без revalidate. Он не запускает открытие родительского товара.
- Page.Filter повторяет механику магазинов: SearchController читает/изменяет
  `term` через RouteQueryServiceInterface, ProductController.loader передает
  этот параметр в ProductService.findAll. Поиск выполняется на сервере;
  введенный запрос восстанавливается из URL, сброс очищает term.

- Догрузка: module-scoped singleton Collector, порции по 50, nextToken до null. Table.lastRowTrigger запускает общий useRevalidate() модуля; loading показывает штатный прогресс. Ошибка не продвигает курсор и не удаляет накопленные данные.
- При изменении query-фильтра контроллер начинает новую коллекцию; страницы разных выборок не объединяются.
