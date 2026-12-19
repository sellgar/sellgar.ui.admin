import React from 'react';
import { isHttpException } from '@sellgar/app';
import { useSubmit } from '@sellgar/app/react';
import { Caption } from '@sellgar/kit';

import { ShopPickupPointModifyControllerInterface } from '../../../classes/controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';

import s from './default.module.css';

export const ErrorMessage: React.FC = () => {
  const { error } = useSubmit(ShopPickupPointModifyControllerInterface);
  const message = isHttpException(error)
    ? error.status === 409
      ? 'Точка изменилась или адрес больше не доступен для самовывоза. Проверьте адреса магазина и откройте форму заново.'
      : 'Сохранение не подтверждено. Повторите отправку с теми же значениями. Если ошибка повторится, проверьте список.'
    : error instanceof Error
      ? error.message
      : 'Не удалось сохранить. Попробуйте ещё раз.';

  return (
    <div className={s.wrapper} role={'alert'}>
      <Caption state={'destructive'} caption={message} />
    </div>
  );
};
