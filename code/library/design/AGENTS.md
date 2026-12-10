# AGENTS

## Зона ответственности

`@library/design` владеет shared visual wrappers.

## Правила

- Пакет должен оставаться domain-free.
- Не импортировать modules, frames, widgets, layouts или domain services.
- Предпочитать primitives из `@sellgar/kit` вместо custom duplicated UI.
- Добавлять components только если они реально shared между несколькими владельцами.
- DateTime — общее двухстрочное отображение даты и времени для таблиц корзин и
  заказов: dateFormat/timeFormat, Typography caption-m medium и caption-s regular,
  вторичный цвет и без собственных боковых отступов.
