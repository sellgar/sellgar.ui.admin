const ORDER_OPERATION_LABELS: Readonly<Record<string, string>> = {
  adjust: 'Изменение состава',
  reduce: 'Исключение товаров',
  cancel: 'Отменить заказ',
  fulfill: 'Завершить исполнение',
  return: 'Оформить возврат',
  restock: 'Принять возврат на склад',
  refund: 'Повторить возврат денег',
};

export const orderOperationFormat = (kind: string): string => ORDER_OPERATION_LABELS[kind] ?? kind;
