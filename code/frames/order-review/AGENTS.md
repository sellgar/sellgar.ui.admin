# Просмотр заказа

- `@frame/order-review` открывается в общем application Drawer поверх списка заказов:
  `/orders#order/:uuid`. Отдельной route-страницы заказа нет.
- Declaration использует `@Module`; FrameView — существующий FrameLayout.
  Заголовок содержит Drawer.Close. Ширина и закрытие принадлежат общему shell/kit.
- Loader OrderReviewController загружает OrderDetailEntity через домен. Дети view
  читают готовые loader data; HTTP и финансовых расчётов во view нет.
- Денежный блок показывает оплаченную сумму либо сумму неоплаченного заказа.
  Refunded/pending/due показываются только при ненулевом значении; суммы не складываются.
- OrderOperationRoute открывает форму действия в том же nested router.
  После принятой команды карточка перечитывается; «Назад» возвращает без команды.
- Timer перечитывания активной обработки принадлежит controller и очищается dispose.
  Backend FSM, snapshot, количества и расчёты при переносе не меняются.
- Проверка: типы host/frame, controller tests, сборка Admin и браузерные переходы
  список → карточка → действие → назад, закрытие Drawer и прямой URL фрейма.
