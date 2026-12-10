# AGENTS

## Зона ответственности

`@module/sign-in` владеет public route входа.

## Правила

- Auth form state, submit flow и sign-in UI держать здесь.
- Authenticated shell behavior сюда не относится.
- Redirect/navigation behavior должен быть согласован с auth policies в `AdminApplication`.
- Auth services из `@library/domain` использовать через local controller bindings.
- Поля и сообщения — из кита. Валидация формы — react-hook-form + yupResolver;
  ожидаемые HTTP/transport-отказы controller возвращает результатом action.
  После await useSubmit форма передаёт результат в setError('root.server', error).
  UI читает ошибки только из RHF. Отдельное состояние ошибки, синхронизацию через
  effect и обход framework submit не добавлять. Неожиданные ошибки остаются framework failures.
- Общая ошибка входа отображается в Field.Caption пароля. handleSubmit сначала
  проверяет валидацию и только при её успехе запускает запрос. Общую ошибку
  не переносить в errors.password.
- Не показывать технические response.message, stack и содержимое запроса входа.
  Неверные credentials, ограничение попыток, transport timeout и недоступность
  сервиса имеют разные понятные сообщения; данные пользователя при отказе сохраняются.
