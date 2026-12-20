import React from 'react';

import { isHttpException } from '@sellgar/app';
import { useController, useSubmit } from '@sellgar/app/react';
import { Caption } from '@sellgar/kit';

import { ShopReceivingControllerInterface } from '../../../classes/controller/shop-receiving/shop-receiving-controller.interface.ts';

export const ErrorMessage: React.FC = () => {
  const controller = useController(ShopReceivingControllerInterface);
  const { error } = useSubmit(ShopReceivingControllerInterface);
  const message = controller.requiresReopen
    ? 'Настройки изменены другим сотрудником. Ничего не сохранено. Закройте форму и откройте её снова.'
    : controller.awaitingConfirmation
      ? 'Ответ о сохранении не получен. Выбор сохранён в форме. Нажмите «Повторить сохранение», чтобы узнать результат.'
      : isHttpException(error)
        ? 'Не удалось сохранить выбор. Проверьте данные и попробуйте снова.'
        : error instanceof Error
          ? error.message
          : 'Не удалось сохранить выбор.';

  return (
    <div role={'alert'}>
      <Caption state={'destructive'} caption={message} />
    </div>
  );
};
