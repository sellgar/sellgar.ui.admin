# Стиль Кода

## TypeScript

- Для controllers и services предпочитать explicit public interfaces.
- Публичный API package держать в `src/index.ts`.
- Локальные implementation files держать private, если другому package не нужен stable export.
- Не делать broad refactors при исправлении narrow runtime/UI bugs.

## React

- View components должны быть небольшими и package-local.
- Для navigation, controllers и loader data использовать runtime hooks из `@sellgar/app/react` и route tokens из `@library/route-tokens`.
- Все формы, в том числе поиск и фильтры, оформлять через `react-hook-form`
  (`useForm`, `FormProvider`, `handleSubmit`). Для kit form inputs, которым нужна
  controlled integration, использовать `Controller`/`useController`.
- Схему валидации хранить рядом с формой и подключать через `yupResolver`.
  У формы задавать `noValidate`, ошибки показывать под полями через kit Caption.
  Не использовать ручной `FormData` или отдельный `useState` как модель формы.
- По возможности инициализировать form values напрямую из loader data.

## Именование

- Module packages: `@module/<feature>`.
- Frame packages: `@frame/<feature>-modify`.
- Widget packages: `@widget/<name>`.
- Controller interfaces заканчиваются на `ControllerInterface`.
- CSS modules импортируются как `s`.

## UI Kit

- Использовать components из `@sellgar/kit` вместо локальных ad hoc controls.
- Использовать SVG icons из `@sellgar/kit/icons`.
- Не добавлять font-icon based code для новой работы.

## Документация

Вся документация пишется на русском языке. Технические имена, paths, commands и API identifiers оставлять в code literals.
