const ORDER_OPERATION_LABELS: Readonly<Record<string, string>> = {
  reduce: 'Скорректировать состав',
  cancel: 'Отменить заказ',
  fulfill: 'Завершить исполнение',
  return: 'Оформить возврат',
  restock: 'Принять возврат на склад',
  refund: 'Повторить возврат денег',
};

export const orderOperationFormat = (kind: string): string => ORDER_OPERATION_LABELS[kind] ?? kind;
