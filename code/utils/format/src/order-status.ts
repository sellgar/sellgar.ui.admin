const ORDER_STATUS_LABELS: Readonly<Record<string, string>> = {
  draft: 'Оформляется',
  confirming: 'Подтверждается',
  rejecting: 'Отменяется оформление',
  rejected: 'Не оформлен',
  ready: 'Ожидает оплаты',
  processing: 'Оплата обрабатывается',
  paid: 'Оплачен',
  expiring: 'Истекает срок оплаты',
  expired: 'Срок оплаты истёк',
  cancelled: 'Отменён',
  completed: 'Исполнен',
  partially_returned: 'Частично возвращён',
  returned: 'Возвращён',
};

export const orderStatusFormat = (status: string): string => ORDER_STATUS_LABELS[status] ?? status;
