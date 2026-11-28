# AGENTS.md

Общие правила пакетов: [docs/agent/package-common.md](../../../docs/agent/package-common.md).

## Назначение

`@widget/theme` — runtime Widget переключения темы с application initializer. Хранит общую настройку темы,
учитывает `prefers-color-scheme`, выставляет `data-theme` на `html` и даёт UI
переключения темы.

## Границы

- Публичные exports: `ThemeWidget`, `ThemeApplicationBindings`, `ThemeInitializer`.
- `ThemeApplicationBindings` подключается в application scope; `ThemeInitializer`
  выполняется первым, до проверки авторизации. Тема применяется и к splash,
  public routes и ошибкам запуска. Подписки освобождает application disposables.
- Widget props содержат `isOnlyIcon?: boolean` и выводятся потребителем из
  `WidgetDefinition`; отдельно их не экспортировать.
- Не создавать `widget.provider.tsx` и приватный React Context. Lifecycle темы
  принадлежит application initializer из `src/initializers/`.
- Preference меняется через controller action, а состояние хранится
  в application-scoped store. Widget bindings регистрируют только controller;
  не создавать отдельный store/provider при монтировании переключателя.
- Storage key/value для настройки темы считать задачей миграции.
- Общие settings/preferences, backend profile settings, design tokens, route
  policies и правила размещения в layout здесь не размещать.

## Проверка

- Изменение initializer/storage/system theme: сборка и ручная проверка
  переключения темы.
- Изменение view: проверить потребителей в navigate layout.
- Изменение DOM/theme-контракта: проверить `data-theme` и визуальный результат.
