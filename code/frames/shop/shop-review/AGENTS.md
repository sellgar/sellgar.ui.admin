# Карточка магазина

- `@frame/shop-review` владеет просмотром магазина в общем Drawer; данные загружает ShopServiceInterface по args.params.uuid.
- Карточка открывается по ShopReviewRoute. Редактирование переходит к ShopModifyRoute, настройки получения — к ShopReceivingOptionsRoute с shopUuid этого магазина.
- Адреса и реквизиты принадлежат Shop; настройки способов, перевозчиков и точек самовывоза редактируются в отдельном сценарии Fulfillment.
- Использовать действующие Module/Layout declarations, route tokens и общий FrameLayout. Legacy useFrame/open props здесь не применять.
