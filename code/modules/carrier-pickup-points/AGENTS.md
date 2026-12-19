# Пункты выдачи перевозчика

- Пакет `@module/carrier-pickup-points` владеет списком и его loader.
- Состав списка задаёт Fulfillment; отключённые записи не скрывать.
- Использовать публичный FulfillmentServiceInterface, новый Table и route tokens.
- Формы принадлежат frames/fulfillment; HTTP и правила исполнения здесь не размещать.
- Коллекции с курсором используют InjectCollector; после сохранения выполняется явный переход к списку с новой выборкой.
