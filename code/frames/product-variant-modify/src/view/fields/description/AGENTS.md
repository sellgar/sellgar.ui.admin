# Поле описания

Локальное RHF-поле `description`. MarkdownEditor подключается через Controller:
value/onChange/onBlur/ref принадлежат RHF, pending блокирует редактор.
Подпись и ошибка связаны через ARIA. Значение остаётся строкой Markdown;
сохранение и загрузка принадлежат существующему controller/mapper формы.
