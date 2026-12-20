# Способ получения

- Drawer `delivery-method-modify` использует общий application shell и FrameLayout.
- Формой владеют react-hook-form/Yup; поля читают form context и controller своего frame без цепочки props.
- Mutation принадлежит controller: commandId сохраняется при неизвестном результате, версия берётся из загруженного объекта.
- После успеха blocker разрешает явный переход к списку с revalidate; состав списка перечитывается с начала.
- Component tests и stories не создавать; существенные повторы, ошибки и эффекты проверяются controller tests и browser smoke.

- Собственные поля справочника; никаких ссылок на магазин, перевозчика или адрес Shop.
