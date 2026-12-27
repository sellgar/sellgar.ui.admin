# @frame/product-variant-modify

Форма создания и редактирования варианта в общем Drawer shell.
Загрузка и сохранение принадлежат VariantModifyController, преобразование — VariantFormMapper.
Описание редактируется MarkdownEditor из `@sellgar/kit/md` через RHF Controller,
включая ref/onBlur, ошибки и disabled при сохранении. API получает строку Markdown.
Свои черновики форма не дублирует вне RHF. Просмотр принадлежит product-variant-review.
