const OPERATION_STATE_LABELS: Readonly<Record<string, string>> = {
  processing: 'Обрабатывается',
  completed: 'Завершено',
  failed: 'Не выполнено',
};

export const orderOperationStateFormat = (status: string, kind: string, failureCode: string | null): string => {
  if (status === 'failed' && failureCode === 'refund_failed') {
    return kind === 'refund' ? 'Возврат денег не выполнен' : 'Изменение применено, возврат денег не выполнен';
  }

  return OPERATION_STATE_LABELS[status] ?? status;
};
