# @frame/product-variant-modify

Форма создания и редактирования варианта в общем Drawer shell.
Загрузка и сохранение принадлежат VariantModifyController, преобразование — VariantFormMapper.
Описание редактируется MarkdownEditor из `@sellgar/kit/md` через RHF Controller,
включая ref/onBlur, ошибки и disabled при сохранении. API получает строку Markdown.
Свои черновики форма не дублирует вне RHF. Просмотр принадлежит product-variant-review.

Ошибка submit отображается приватным ErrorMessage через Caption кита. Форма не должна молча оставаться открытой после неудачной отправки.

После сохранения API возвращает полный ProductEntity. Обновить его через updateEntity
до закрытия frame, как в формах Brand/Category; revalidate закрытого frame не обновляет
родительскую карточку товара. Число изображений и имя варианта должны меняться сразу.
