# Пункт выдачи

- Drawer `carrier-pickup-point-modify` использует общий application shell и FrameLayout.
- Формой владеют react-hook-form/Yup; поля читают form context и controller своего frame без цепочки props.
- Mutation принадлежит controller: commandId сохраняется при неизвестном результате, версия берётся из загруженного объекта.
- После успеха blocker разрешает явный переход к списку с revalidate; состав списка перечитывается с начала.
- Код перевозчика неизменяем после создания; ПВЗ всегда связан с carrierUuid маршрута.
- Component tests и stories не создавать; существенные повторы, ошибки и эффекты проверяются controller tests и browser smoke.
